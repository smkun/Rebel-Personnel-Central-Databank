export interface Character {
  id: string;
  name: string;
  species: string;
  backstory: string;
  affiliation: string;
  status: string;
  imageUrl: string;
  createdAt: string;
}

export interface ApiResponse<T> {
  data: T;
  error?: string;
}
