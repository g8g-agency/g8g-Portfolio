import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    DO $$ BEGIN
      CREATE TYPE "public"."enum_videos_status" AS ENUM('draft', 'uploading', 'processing', 'ready', 'errored');
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;

    CREATE TABLE IF NOT EXISTS "videos" (
      "id" serial PRIMARY KEY NOT NULL,
      "title" varchar NOT NULL,
      "description" varchar,
      "alt" varchar,
      "status" "enum_videos_status" DEFAULT 'draft' NOT NULL,
      "mux_playback_id" varchar,
      "duration" numeric,
      "aspect_ratio" varchar,
      "thumbnail_url" varchar,
      "mux_upload_id" varchar,
      "mux_asset_id" varchar,
      "error_message" varchar,
      "last_webhook_event_id" varchar,
      "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
      "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
    );

    ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "videos_id" integer;
    CREATE INDEX IF NOT EXISTS "videos_status_idx" ON "videos" USING btree ("status");
    CREATE INDEX IF NOT EXISTS "videos_mux_playback_id_idx" ON "videos" USING btree ("mux_playback_id");
    CREATE INDEX IF NOT EXISTS "videos_mux_upload_id_idx" ON "videos" USING btree ("mux_upload_id");
    CREATE INDEX IF NOT EXISTS "videos_mux_asset_id_idx" ON "videos" USING btree ("mux_asset_id");
    CREATE INDEX IF NOT EXISTS "videos_updated_at_idx" ON "videos" USING btree ("updated_at");
    CREATE INDEX IF NOT EXISTS "videos_created_at_idx" ON "videos" USING btree ("created_at");

    DO $$ BEGIN
      ALTER TABLE "payload_locked_documents_rels"
        ADD CONSTRAINT "payload_locked_documents_rels_videos_fk"
        FOREIGN KEY ("videos_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;
    EXCEPTION
      WHEN duplicate_object THEN null;
    END $$;

    CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_videos_id_idx"
      ON "payload_locked_documents_rels" USING btree ("videos_id");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "videos" DISABLE ROW LEVEL SECURITY;
    DROP TABLE IF EXISTS "videos" CASCADE;
    ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT IF EXISTS "payload_locked_documents_rels_videos_fk";
    DROP INDEX IF EXISTS "payload_locked_documents_rels_videos_id_idx";
    ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "videos_id";
    DROP TYPE IF EXISTS "public"."enum_videos_status";
  `)
}
