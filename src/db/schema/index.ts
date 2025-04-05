import { MODEL_NAME as UserModelName, UserModel } from "./User";
import { MODEL_NAME as DriverModelName, DriverModel } from "./Driver";

const Models = {
  [UserModelName]: UserModel,
  [DriverModelName]: DriverModel
};


type CollectionsEnum = keyof typeof Models

export {
    Models
};

export type { CollectionsEnum };

