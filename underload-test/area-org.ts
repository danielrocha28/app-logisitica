import { MongoClientDBInit } from "@/infra/db";
import { OrganizationService } from "@/services/organization.service";
import { info } from "encore.dev/log";
import { readCsvAsync, CsvCoordinate } from 'tmlogistica-core-rs'

var start = new Date();

if (!mongodb.isConnected) {
  await mongodb.connect();
}

const service = new OrganizationService(mongodb);

async function findAreaByPoint(remessa: string, lng: number, lat: number) {
  await service.createOrganization({ coordinates: [lng, lat], name: remessa });
}

const csv = await readCsvAsync('./Consulta_Pedido.csv', false) as CsvCoordinate[];
info(`Processing ${csv.length} rows...`);

await Promise.all(
  csv.map(point => findAreaByPoint(point.remessa, point.longitude, point.latitude))
);

var end = new Date();
const durationMs = end.getTime() - start.getTime();
info(`Execution time: ${durationMs} ms (${(durationMs / 1000).toFixed(2)} seconds)`);

process.exit();