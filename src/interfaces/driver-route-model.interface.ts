export enum DriverRouteEnum {
IN_PROGRESS = 'in_progress',
COMPLETED = 'completed',
CANCELED = 'canceled',  
UNCOMPLETED = 'uncompleted',
}

export const DEFAULT_ROUTE_STATUS = DriverRouteEnum.IN_PROGRESS