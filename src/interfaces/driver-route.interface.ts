export interface AssignRouteToDriverDTO {
    body: {
    driverID:     String;
    routeID:      String;
}}

export interface CreateDriverRouteResponse {
  id:          string;
  driverID:    string;
  routeID:     string;
  date:        Date;
  departureAt: Date;
  status:      string;
}

