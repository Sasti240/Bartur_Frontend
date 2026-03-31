// src/models/CustomResponseDTO.ts

export interface CustomResponseDTO<T> {
  code: string;
  message: string;
  state: number;
  responseObject: T;
}
