export enum UserRole {
  ADMIN = 'admin',
  ORGANIZATION = 'organization',
  COMPANY_USER = 'company_user',
  EMPLOYEE = 'employee',
  USER = 'user',
}

export const ORGANIZATION_ROLES = [UserRole.ORGANIZATION, UserRole.COMPANY_USER, UserRole.EMPLOYEE];
export const EMPLOYEE_ROLES = [UserRole.EMPLOYEE, UserRole.COMPANY_USER];
