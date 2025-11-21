export interface Character {
  id: string;
  name: string;
  role: string;
  species: string;
  status: 'active' | 'mia' | 'kia' | 'retired';
  lastUpdated: string;
  portraitUrl: string;
  summary: string;
  backstory: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}
