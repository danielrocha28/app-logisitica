export interface AssignRideDTO {
  body: {
    driverID:     String;
    routeID:      String;
  }
}

export interface CreateRideResponse {
  id:          string;
  driverID:    string;
  routeID:     string;
  date:        Date;
  departureAt: Date;
  status:      string;
}

