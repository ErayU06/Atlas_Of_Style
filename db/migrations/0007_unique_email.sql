--> Aynı e-postayla ikinci hesap açılmasını engeller.
--> Sütun eklemiyor: `email` zaten var ve nullable kalıyor.
--> `WHERE email IS NOT NULL` sayesinde e-postası olmayan mevcut
--> kullanıcılar kuralın dışında kalıyor; NULL'lar birbiriyle çakışmıyor.
--> Geri alma: DROP INDEX "users_email_lower_uniq";
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_lower_uniq" ON "users" (lower("email")) WHERE "email" IS NOT NULL;
