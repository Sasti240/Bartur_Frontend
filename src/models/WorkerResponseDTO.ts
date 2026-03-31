export interface WorkerResponseDTO {
  id: number;
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: string;
  rating: number;
  avatar: string;
  available: boolean;
}

export interface WorkerRequestDTO {
  name: string;
  email: string;
  phone: string;
  specialty: string;
  experience: string;
  rating: number;
}
