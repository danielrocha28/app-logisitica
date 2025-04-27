import { MODEL_NAME as UserModelName, UserModel } from "./User";
import { MODEL_NAME as DriverModelName, DriverModel } from "./Driver";
import { MODEL_NAME as RideName, RideModel } from "./Ride";
import { MODEL_NAME as RouteName, RouteModel } from "./Route"
import { MODEL_NAME as AreaName, AreaModel } from "./Area"
import { MODEL_NAME as OrganizationName, OrganizationModel} from "./Organization"
import { MODEL_NAME as DriverHistoryName, DriverHistoryModel} from "./DriverHistory"
import { MODEL_NAME as  DriverLocationName, DriverLocationModel} from "./DriverLocation" 

const Models = {
  [UserModelName]: UserModel,
  [DriverModelName]: DriverModel,
  [RideName]: RideModel,
  [RouteName]: RouteModel,
  [AreaName]: AreaModel,
  [OrganizationName]: OrganizationModel,
  [DriverHistoryName]: DriverHistoryModel,
  [DriverLocationName]: DriverLocationModel
};
type CollectionsEnum = keyof typeof Models;

export { Models };
export type { CollectionsEnum };