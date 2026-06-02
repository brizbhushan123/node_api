export interface User {
  _id: string;
  email: string;
  role: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface ApiMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface ApiResponse<T = unknown> {
  status: boolean;
  success?: boolean;
  message: string;
  meta?: ApiMeta;
  data?: T;
  errors?: Record<string, string>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface Case {
  _id: string;
  caseNumber: string;
  title: string;
  description?: string;
  status: 'open' | 'in_progress' | 'closed' | 'pending';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assignedTo?: User;
  category?: Category;
  threatType?: string;
  location?: string;
  reportedBy?: string;
  attachments?: string[];
  notes?: CaseNote[];
  createdAt: string;
  updatedAt: string;
}

export interface CaseNote {
  _id: string;
  content: string;
  createdBy: User;
  createdAt: string;
}

export interface Employee {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: string;
  department?: string;
  isActive: boolean;
  avatar?: string;
  createdAt: string;
}

export interface Expense {
  _id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
  description?: string;
  receipt?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdBy: User;
  createdAt: string;
}

export interface Mileage {
  _id: string;
  date: string;
  startLocation: string;
  endLocation: string;
  distance: number;
  purpose: string;
  rate?: number;
  total?: number;
  createdBy: User;
  createdAt: string;
}

export interface Todo {
  _id: string;
  title: string;
  description?: string;
  status: 'pending' | 'in_progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  assignedTo?: User;
  createdAt: string;
}

export interface Category {
  _id: string;
  name: string;
  description?: string;
  type: string;
  isActive: boolean;
  createdAt: string;
}

export interface Notification {
  _id: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export interface DashboardStats {
  totalCases: number;
  openCases: number;
  closedCases: number;
  totalEmployees: number;
  totalExpenses: number;
  pendingTodos: number;
  recentCases?: Case[];
  recentExpenses?: Expense[];
}

export interface Subscription {
  _id: string;
  plan: string;
  status: 'active' | 'inactive' | 'cancelled' | 'trial';
  startDate: string;
  endDate?: string;
  amount: number;
  features: string[];
}

export interface Profile {
  _id: string;
  user: User;
  bio?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  avatar?: string;
}
