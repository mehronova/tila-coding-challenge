import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import * as XLSX from 'xlsx';
import { COUNTRY_ISOS } from '../constants/country-isos';
import { PrismaService } from '../prisma.service';

@Injectable()
export class EtlService {
  private readonly logger = new Logger(EtlService.name);

  constructor(private readonly prisma: PrismaService) {}

  onModuleInit() {
    this.runEtl();
  }

  private readonly BATCH_SIZE = 500;

  @Cron(CronExpression.EVERY_12_HOURS)
  async runEtl() {
    this.logger.log('Starting ETL process');
    try {
      // Clean up any rows with NaN lat/lon from previous bad imports
      await this.prisma.$executeRawUnsafe(
        `DELETE FROM seaports WHERE latitude != latitude OR longitude != longitude`,
      );

      const rows = await this.fetchRows();
      let upserted = 0;
      let skipped = 0;

      // Transform and validate all rows first
      const validRows: { portName: string; locode: string; latitude: number; longitude: number; timezoneOlson: string | null; countryIso: string | null }[] = [];

      for (const row of rows) {
        const rawPortName = (row['portName'] ?? '').replace(/\s*\{[^}]*\}\s*/g, '').trim();
        const locode = (row['unLocCode'] ?? '').trim();
        const latitude = parseFloat(row['latitude']);
        const longitude = parseFloat(row['longitude']);
        const timezoneOlson = row['appTimeZone']?.trim() || null;
        const countryIso = COUNTRY_ISOS[(row['country'] ?? '').toLowerCase().trim()] ?? null;

        if (!locode || !rawPortName) {
          this.logger.warn(`Skipping row: missing locode or portName (raw: "${row['portName']}", locode: "${row['unLocCode']}")`);
          skipped++;
          continue;
        }

        if (isNaN(latitude) || isNaN(longitude)) {
          this.logger.warn(`Skipping row ${locode}: invalid lat/lon`);
          skipped++;
          continue;
        }

        validRows.push({ portName: rawPortName, locode, latitude, longitude, timezoneOlson, countryIso });
      }

      // Process in batches using transactions
      for (let i = 0; i < validRows.length; i += this.BATCH_SIZE) {
        const batch = validRows.slice(i, i + this.BATCH_SIZE);
        await this.prisma.$transaction(
          batch.map((r) =>
            this.prisma.seaport.upsert({
              where: { locode: r.locode },
              update: { portName: r.portName, latitude: r.latitude, longitude: r.longitude, timezoneOlson: r.timezoneOlson, countryIso: r.countryIso },
              create: r,
            }),
          ),
        );
        upserted += batch.length;
      }

      this.logger.log(`ETL complete: ${upserted} upserted, ${skipped} skipped out of ${rows.length} rows`);
    } catch (error: any) {
      this.logger.error('ETL process failed', error.stack);
    } finally {
      this.logger.log('ETL process completed');
    }
  }

  /**
   * Fetches seaport rows from the Azure Blob Storage xlsx file.
   * Uses the SAS URL from the environment to list blobs, find the xlsx, download and parse it.
   */
  async fetchRows(): Promise<any[]> {
    const rawUrl = process.env.AZURE_STORAGE_SAS_URL;
    if (!rawUrl) throw new Error('AZURE_STORAGE_SAS_URL environment variable is not set');

    // Ensure the container-listing params are present
    const url = new URL(rawUrl);
    if (!url.searchParams.has('restype')) url.searchParams.set('restype', 'container');
    if (!url.searchParams.has('comp')) url.searchParams.set('comp', 'list');
    const SAS_URL = url.toString();

    // Step 1: List all blobs in the container using the SAS URL
    const SAS_RESPONSE = await fetch(SAS_URL);
    if (!SAS_RESPONSE.ok) throw new Error(`Failed to list blobs: ${SAS_RESPONSE.statusText}`);
    // The response is an XML document containing <Name> elements for each blob
    const xml = await SAS_RESPONSE.text();

    // Step 2: Parse blob names from the XML and find the first .xlsx/.xls file
    const names = [...xml.matchAll(/<Name>([^<]+)<\/Name>/g)].map(m => m[1]);
    const xlsxBlob = names.find(n => n.endsWith('.xlsx') || n.endsWith('.xls'));
    if (!xlsxBlob) throw new Error('No xlsx file found in the container');

    // Step 3: Build a blob-level download URL
    const [base, query] = SAS_URL.split('?');
    const params = new URLSearchParams(query);
    params.delete('restype');
    params.delete('comp');
    const blobUrl = `${base}/${encodeURIComponent(xlsxBlob)}?${params.toString()}`;

    // Step 4: Download the blob and convert it to a Node.js Buffer
    const blobRes = await fetch(blobUrl);
    if (!blobRes.ok) throw new Error(`Failed to download blob: ${blobRes.statusText}`);
    const buffer = Buffer.from(await blobRes.arrayBuffer());

    // Step 5: Parse the Excel workbook and return the first sheet as an array of row objects
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    return XLSX.utils.sheet_to_json(workbook.Sheets[workbook.SheetNames[0]]);
  }
}
