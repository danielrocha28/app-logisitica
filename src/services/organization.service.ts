import { MongoClientDB } from "@/infra/db";
import { Organization } from "@/infra/db/schema/Organization";
import { CreateOrganizationDTO, CreateOrganizationResponse } from "@/interfaces/organization.interface";
import { APIError } from "encore.dev/api";

export class OrganizationService {
  constructor(private mongodb: MongoClientDB) {}

  async createOrganization(payload: CreateOrganizationDTO["body"]): Promise<CreateOrganizationResponse> {
    const { name, areaID, coordinates } = payload;

    const organizationAlreadyExists = await this.mongodb.Organization.findOne({ name });
    if (organizationAlreadyExists) { throw APIError.alreadyExists("Organization with this name already exists."); }

    const organization: Omit<Organization, 'id'> = {
      name,
      areaID,
      location: {
        type: 'Point',
        coordinates
      }
    };

    await this.presaveOrganization(organization);
    const { id } = await this.mongodb.Organization.create(organization);

    return {
      message: "Organization created successfully.",
      organization: {
        id,
        name: organization.name,
        areaID: organization.areaID,
        location: organization.location,
      },
    };
  }

  private async presaveOrganization(organization: Omit<Organization, 'id'>): Promise<void> {
    const point = organization.location!;
    const area = await this.mongodb.Area.findOne({ geometry: { $geoIntersects: { $geometry: point } } });

    if (area && (!organization.areaID || organization.areaID.toString() !== area.id)) { organization.areaID = area.id; }
    else if (!area && organization.areaID) { organization.areaID = undefined; }
  }

}