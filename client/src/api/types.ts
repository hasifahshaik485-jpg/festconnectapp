export type EventCategory =
  | 'Pop Culture'
  | 'Markets'
  | 'Music'
  | 'Wellness'
  | 'Technology'
  | 'Food & Drink'
  | 'Arts';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  category: EventCategory;
  area: string;
  venue: string;
  price: number;
  imageUrl: string;
  organizer: string;
  featured?: boolean;
}

export interface EventQuery {
  search?: string;
  date?: string;
  category?: string;
}

export interface CreateEventInput {
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  category: EventCategory;
  area: string;
  venue: string;
  price: number;
  imageUrl: string;
  organizer: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthInput {
  email: string;
  password: string;
}

export interface RegisterInput extends AuthInput {
  name: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface HealthStatus {
  status: string;
  services: Record<string, string>;
}

export interface UploadResponse {
  imageUrl: string;
  publicId: string;
}

export interface ApiClient {
  health(): Promise<HealthStatus>;
  listEvents(query?: EventQuery): Promise<Event[]>;
  getEvent(id: string): Promise<Event | null>;
  createEvent(input: CreateEventInput): Promise<Event>;
  uploadImage(file: File): Promise<UploadResponse>;
  login(input: AuthInput): Promise<AuthResponse>;
  createAccount(input: RegisterInput): Promise<AuthResponse>;
  getCurrentUser(): Promise<User | null>;
  logout(): Promise<void>;
  listCategories(): Promise<EventCategory[]>;
  listAreas(): Promise<string[]>;
}
