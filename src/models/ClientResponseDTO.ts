// src/models/ClientResponseDTO.ts

export interface ClientResponseDTO {
  id: number;
  name: string;
  password: string;
  phone: string;
  email: string;
}
export interface ClientRequestDTO {
  name: string;
  password: string;
  email: string;
  phone: string;
  // agrega los campos que tengas definidos en tu DTO de backend
}