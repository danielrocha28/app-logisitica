import { Organization } from "@/infra/db/schema/Organization";

export interface CreateOrganizationDTO {
  body: {
    name: string;
    areaID?: string;
    coordinates: [number, number]; // entrada simples com coordinates
  };
}

export interface CreateOrganizationResponse {
  message: string;
  organization: {
    id: string;
    name: string;
    areaID?: string;
    location: {
      type: 'Point';
      coordinates: [number, number];
    };
  };
}
