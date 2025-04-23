import { Driver } from "@/infra/db/schema/Driver";

export interface UpdateDriverHistoryDTO {
  driverID: string;
  operatorID: string;
  history: {
    new: Partial<Driver>;
    old: Partial<Driver>;
  };
}

export interface UpdateDriverHistoryResponse {
  message: string
}
  