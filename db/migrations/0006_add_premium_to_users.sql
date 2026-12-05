ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumUntil" timestamp;--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumSource" varchar(32);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumProductId" varchar(64);--> statement-breakpoint
ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "premiumOriginalTxId" varchar(64);