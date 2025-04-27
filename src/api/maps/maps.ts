import { api } from "encore.dev/api";
import { AreaService } from "@/services/area.service";
import { MongoClientDBInit } from "@/infra/db";
import { FastStringifyGeoJSON as stringify } from "@/utils/stringify-json.utils";

import path from 'path'
import { readFile } from 'fs/promises'
import ejs from "ejs";

const { mongodb } = await MongoClientDBInit();
const service = new AreaService(mongodb);

const htmlTemplate = await readFile(path.join('./src/template-ejs/map.ejs'), 'utf-8');

export const mapArea = api.raw(
  {
    expose: true,
    method: 'GET',
    path: '/map-area',
    auth: false,
  },
  async (_req, resp) => {
    const features = (await service.areasToGeoJSON({})).map(area => stringify(area)).join(',');

    const geojson = `{
      "type": "FeatureCollection",
      "features": [${features}]
    }`;

    const html = ejs.render(htmlTemplate, { geojson: geojson });

    resp.setHeader("Content-Type", "text/html");
    resp.end(html);
  }
);