import { MongoClientDB } from "@/infra/db";
import {CreateOrganizationDTO, CreateOrganizationResponse} from "@/interfaces/organization.interface";
import { APIError } from "encore.dev/api";

export class OrganizationService {
  constructor(private mongodb: MongoClientDB) {}

  async createOrganization(
    payload: CreateOrganizationDTO["body"]): Promise<CreateOrganizationResponse> {
    const { name, areaID, coordinates } = payload;

    const organizationAlreadyExists = await this.mongodb.Organization.findOne({ name });
    if (organizationAlreadyExists) {
      throw APIError.alreadyExists("Organization with this name already exists.");
    }

    const organization = await this.mongodb.Organization.create({
      name,
      areaID,
      location: {
        type: "Point",
        coordinates,
      },
    });

    return {
      message: "Organization created successfully.",
      organization: {
        id: organization.id,
        name: organization.name,
        areaID: organization.areaID,
        location: organization.location,
      },
    };
  }
}
