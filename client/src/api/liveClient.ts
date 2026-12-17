import type { ApiClient, AuthInput, CreateEventInput, EventQuery, RegisterInput } from './types';
import { http } from './http';
import { getAccessToken, setAccessToken } from './authToken';

export const liveClient: ApiClient = {
  async health() {
    const { data } = await http.get('/health');
    return data;
  },
  async listEvents(query?: EventQuery) {
    const { data } = await http.get('/events', { params: query });
    return data.events;
  },
  async getEvent(id: string) {
    const { data } = await http.get(`/events/${id}`);
    return data.event;
  },
  async createEvent(input: CreateEventInput) {
    const { data } = await http.post('/events', input);
    return data.event;
  },
  async uploadImage(file: File) {
    const body = new FormData();
    body.append('image', file);
    const { data } = await http.post('/uploads/image', body, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  async login(input: AuthInput) {
    const { data } = await http.post('/auth/login', input);
    setAccessToken(data.token);
    return data;
  },
  async createAccount(input: RegisterInput) {
    const { data } = await http.post('/auth/register', input);
    setAccessToken(data.token);
    return data;
  },
  async getCurrentUser() {
    const token = getAccessToken();
    if (!token) return null;
    const { data } = await http.get('/auth/me');
    return data.user;
  },
  async logout() {
    setAccessToken(null);
  },
  async listCategories() {
    return ['Pop Culture', 'Markets', 'Music', 'Wellness', 'Technology', 'Food & Drink', 'Arts'];
  },
  async listAreas() {
    return ['Palace Grounds', 'Shanti Nagar', 'Indiranagar', 'Cubbon Park', 'Koramangala'];
  },
};
