export type Role = 'admin' | 'organization' | 'company_user' | 'employee' | 'user';

export const can = {
  manageEmployees: (role: Role) => ['admin', 'organization'].includes(role),
  manageCases:     (role: Role) => ['admin', 'organization', 'company_user'].includes(role),
  deleteCase:      (role: Role) => ['admin', 'organization'].includes(role),
  manageCatalog:   (role: Role) => role === 'admin',
  viewSubscription:(role: Role) => ['admin', 'organization'].includes(role),
  manageSubscription:(role: Role) => role === 'admin',
  viewAdminStats:  (role: Role) => role === 'admin',
};

export function roleLabel(role: Role): string {
  const map: Record<Role, string> = {
    admin: 'Admin',
    organization: 'Organisation',
    company_user: 'Company User',
    employee: 'Employee',
    user: 'User',
  };
  return map[role] ?? role;
}
