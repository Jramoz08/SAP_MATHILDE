-- AlterTable: add columns as nullable first so existing rows can be backfilled
ALTER TABLE "space" ADD COLUMN "client_id" INTEGER,
ADD COLUMN "portal_id" INTEGER;

-- Backfill existing spaces
UPDATE "space" SET "client_id" = (SELECT "id" FROM "client" WHERE "name" = 'colsubsidio'),
                   "portal_id" = (SELECT "id" FROM "portal" WHERE "name" = 'PTV')
WHERE "div_id" = 'mth_tienda__banner-hero';

UPDATE "space" SET "client_id" = (SELECT "id" FROM "client" WHERE "name" = 'avv'),
                   "portal_id" = (SELECT "id" FROM "portal" WHERE "name" = 'app')
WHERE "div_id" = 'mathilde-ads-first';

-- Make columns required (fails if any space was left without client/portal)
ALTER TABLE "space" ALTER COLUMN "client_id" SET NOT NULL,
ALTER COLUMN "portal_id" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "space" ADD CONSTRAINT "space_client_id_fkey" FOREIGN KEY ("client_id") REFERENCES "client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "space" ADD CONSTRAINT "space_portal_id_fkey" FOREIGN KEY ("portal_id") REFERENCES "portal"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
