
export interface TrackDriverLocationDTO {
  body: {
    driverID: string;
    coordinates: [number, number]; 
  };
}


export interface GetDriverLocationDTO {
  id: string;
};

export interface GetDriverLocationResponse {
  driverLocation: {
    driverID: string;
    location: {
      type: "Point";
      coordinates: number[];
    };
    last_update: Date;
  };
}
