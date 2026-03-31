// src/models/BarberServiceResponseDTO.ts

export interface BarberServiceResponseDTO {
  id: number;
  name: string;
  description: string;
  price: number;
}
// src/models/BarberServiceRequestDTO.ts

export interface BarberServiceRequestDTO {
  name: string;
  description: string;
  price: number;
}

