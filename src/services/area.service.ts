import { MongoClientDB } from "@/infra/db";
import { AreaToGeoJSONDTO, AreaToGeoJSONResponse, GeoJSONArea } from "@/interfaces/area.interface";

export class AreaService {
    constructor(private mongodb: MongoClientDB) {}

    async areasToGeoJSON(_payload: AreaToGeoJSONDTO): Promise<AreaToGeoJSONResponse> {
        const areas = await this.mongodb.Area.find({});
        const areasGeoJSON: GeoJSONArea[] = areas.map(area => {
            const areaObject = area.toPersistedObject();
            return {
                type: 'Feature',
                geometry: areaObject.geometry,
                properties: {
                    name: areaObject.municipality
                }
            }
        });

        return areasGeoJSON;
    }
}