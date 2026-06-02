export enum AccountStatus {
  INACTIVE = 0,
  ACTIVE = 1,
  PENDING = 2,
  BLOCKED = 3,
}

export enum CaseStatus {
  NEW = 1,
  PENDING = 2,
  COMPLETED = 3,
  WITHDRAWN = 4,
}

export enum ExpenseStatus {
  PENDING = 0,
  PAID = 1,
  APPROVED = 2,
}

export enum MileageStatus {
  PENDING = 1,
  APPROVED = 2,
  REJECTED = 3,
  WITHDRAWN = 4,
}

export enum TodoStatus {
  PENDING = 0,
  APPROVED = 1,
  DECLINED = 2,
}

export enum HttpStatus {
  OK = 200,
  CREATED = 201,
  NO_CONTENT = 204,
  BAD_REQUEST = 400,
  UNAUTHORIZED = 401,
  FORBIDDEN = 403,
  NOT_FOUND = 404,
  CONFLICT = 409,
  UNPROCESSABLE_ENTITY = 422,
  TOO_MANY_REQUESTS = 429,
  INTERNAL_SERVER_ERROR = 500,
}
