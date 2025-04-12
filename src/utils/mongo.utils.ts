import { Document, Types } from "mongoose";

export function toPersistedObject(self: Document) {
  const { _id, ...obj } = self.toObject({
    virtuals: false,
    getters: false,
    versionKey: false,
    transform: (_, ret) => {
      for (const key in ret) {
        if (ret[key] instanceof Types.ObjectId) {
          ret[key] = ret[key].toString();
        }
      }
      return ret;
    }
  });

  return {
    id: _id,
    ...obj
  }
}