/**
 * Göçleri uygular ve **ne yaptığını söyler.**
 *
 * `drizzle-kit migrate` işini doğru yapıyor ama sessiz: hangi veritabanına
 * bağlandığını yazmıyor, bağlantı asılı kalırsa süresiz bekliyor, ve
 * uygulanacak bir şey yoksa hiçbir şey demeden çıkıyor. Bir göç
 * "uygulanmadı mı, yoksa yanlış veritabanına mı uygulandı" sorusu o
 * sessizlikte cevapsız kalıyor.
 *
 * Bu betik aynı işi drizzle-orm'un kendi göç fonksiyonuyla yapıyor —
 * yani kayıt tutma biçimi birebir aynı, `drizzle.__drizzle_migrations`
 * bozulmuyor — ama öncesinde ve sonrasında ne gördüğünü yazıyor.
 *
 *   node scripts/migrate.mjs --dry   → yalnızca teşhis, hiçbir şey yazmaz
 *   node scripts/migrate.mjs         → teşhis + uygula + doğrula
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const DRY = process.argv.includes("--dry");
const FOLDER = "./db/migrations";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL yok.\n");
  console.error('Kullanım: DATABASE_URL="postgresql://..." node scripts/migrate.mjs');
  process.exit(1);
}

/** Parolayı asla yazdırmadan, bağlanılan yeri göster. */
let where;
try {
  const u = new URL(url);
  where = {
    host: u.hostname,
    port: u.port || "5432",
    database: u.pathname.replace(/^\//, ""),
    user: decodeURIComponent(u.username || ""),
    sslmode: u.searchParams.get("sslmode"),
  };
} catch {
  console.error("DATABASE_URL okunamadı — tam bir postgresql:// adresi mi?");
  process.exit(1);
}

const local = ["localhost", "127.0.0.1", "::1"].includes(where.host);

console.log("Bağlanılan veritabanı");
console.log("  sunucu   :", where.host + ":" + where.port);
console.log("  veritabanı:", where.database);
console.log("  kullanıcı :", where.user || "(belirtilmemiş)");
console.log("  sslmode   :", where.sslmode ?? "(yok)");
if (where.host.endsWith(".render.com") && !where.host.includes(".")) {
  console.log("  ⚠️  Bu bir Render adresi gibi görünmüyor.");
}
if (!local && !where.host.includes(".")) {
  console.log(
    "  ⚠️  Nokta içermeyen sunucu adı genelde Render'ın İÇ adresidir;",
  );
  console.log("     dışarıdan çözülmez ve bağlantı asılı kalır.");
  console.log("     Render → veritabanı → Connections → External Database URL");
}
console.log("");

const pool = new pg.Pool({
  connectionString: url,
  // Asılı kalmak yerine on saniyede hata versin: sessiz bekleme,
  // "hiçbir şey olmadı" gibi görünüp saatler yiyen şey.
  connectionTimeoutMillis: 10_000,
  // Render dışarıdan SSL istiyor. Adreste sslmode yoksa açıyoruz;
  // sertifika zinciri doğrulanmıyor, çünkü bu tek seferlik bir yönetim
  // bağlantısı ve Render'ın zinciri her makinede güvenilir değil.
  ssl: local || where.sslmode ? undefined : { rejectUnauthorized: false },
});

async function rows(sql) {
  const r = await pool.query(sql);
  return r.rows;
}

try {
  const journal = JSON.parse(
    readFileSync(path.join(FOLDER, "meta/_journal.json"), "utf8"),
  );

  let applied = [];
  const tableExists = (
    await rows(
      "select to_regclass('drizzle.__drizzle_migrations') is not null as ok",
    )
  )[0].ok;
  if (tableExists) {
    applied = await rows(
      'select created_at from drizzle.__drizzle_migrations order by created_at',
    );
  }
  const appliedMs = new Set(applied.map((r) => Number(r.created_at)));
  const maxApplied = applied.length
    ? Math.max(...appliedMs)
    : 0;

  console.log(`Göç dosyaları (${FOLDER}): ${journal.entries.length}`);
  const pending = [];
  for (const e of journal.entries) {
    const done = appliedMs.has(e.when);
    // drizzle sırayla ilerliyor: kaydedilen en son zamandan sonrası uygulanır.
    const will = !done && e.when > maxApplied;
    console.log(
      `  ${done ? "✓" : will ? "→" : "!"} ${e.tag}`,
      done ? "" : will ? "(uygulanacak)" : "(ATLANIR — sırası geçmiş)",
    );
    if (will) pending.push(e.tag);
  }
  console.log("");
  console.log(
    `Veritabanında kayıtlı: ${applied.length} göç` +
      (tableExists ? "" : "  (kayıt tablosu henüz yok)"),
  );

  if (pending.length === 0) {
    console.log("Uygulanacak göç yok.");
  } else {
    console.log(`Uygulanacak: ${pending.join(", ")}`);
  }

  if (DRY) {
    console.log("\n--dry verildi, hiçbir şey yazılmadı.");
  } else if (pending.length > 0) {
    console.log("\nUygulanıyor…");
    await migrate(drizzle(pool), { migrationsFolder: FOLDER });
    console.log("Bitti.");
  }

  // ---- Doğrulama: beklenen nesneler gerçekten orada mı --------------
  console.log("\nDurum");
  const checks = [
    [
      "users.premium* sütunları (4 bekleniyor)",
      `select count(*)::int as n from information_schema.columns
         where table_name='users' and column_name like 'premium%'`,
      (n) => n === 4,
    ],
    [
      "password_resets tablosu",
      "select (to_regclass('password_resets') is not null)::int as n",
      (n) => n === 1,
    ],
    [
      "users_email_lower_uniq indeksi",
      `select count(*)::int as n from pg_indexes
         where tablename='users' and indexname='users_email_lower_uniq'`,
      (n) => n === 1,
    ],
    [
      "journal_entries tablosu",
      "select (to_regclass('journal_entries') is not null)::int as n",
      (n) => n === 1,
    ],
  ];
  let allOk = true;
  for (const [label, sql, ok] of checks) {
    const n = (await rows(sql))[0].n;
    const good = ok(n);
    allOk = allOk && good;
    console.log(`  ${good ? "✓" : "✗"} ${label}${good ? "" : `  — bulunan: ${n}`}`);
  }
  console.log("");
  console.log(allOk ? "Veritabanı hazır." : "Eksik var — yukarıdaki ✗ satırlarına bak.");
  process.exitCode = allOk || DRY ? 0 : 1;
} catch (err) {
  console.error("\nHATA:", err?.message ?? err);
  if (String(err?.message).includes("timeout")) {
    console.error(
      "\nBağlantı kurulamadı. En sık sebebi İÇ (internal) adresi kullanmak:",
    );
    console.error("Render → veritabanı → Connections → External Database URL");
  }
  if (String(err?.message).includes("SSL") || String(err?.message).includes("pg_hba")) {
    console.error("\nSSL sorunu: adresin sonuna ?sslmode=require ekleyip dene.");
  }
  process.exitCode = 1;
} finally {
  await pool.end();
}
