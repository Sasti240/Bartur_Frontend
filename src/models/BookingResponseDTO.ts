// src/models/BookingResponseDTO.ts

export interface BookingResponseDTO {
  id: number;
  date: string; // LocalDate se representa como string en formato 'YYYY-MM-DD'
  reservationHour: string;
  clientId: number;
  atencion : string;
  workerId: number;
}
// src/models/BookingRequestDTO.ts

export interface BookingRequestDTO {
  clientId: number;
  workerId: number;
  atencion: string;
  date: string; // Formato ISO (ej. "2025-06-11") al enviarlo al backend
  reservationHour: string;
}

