export enum DriverStatusEnum {
  ACTIVE    = 'active',
  INACTIVE  = 'inactive',
  SUSPENDED = 'suspended',
  PENDING   = 'pending',
}

export const DEFAULT_DRIVER_STATUS = DriverStatusEnum.PENDING;