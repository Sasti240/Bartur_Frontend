// src/services/barberServiceService.ts

import axios from "axios";
import { BarberServiceResponseDTO,BarberServiceRequestDTO } from "../models/BarberServiceResponseDTO";
import { CustomResponseDTO } from "../models/CustomResponseDTO";

const API_URL = "http://localhost:8080/api/services";

// Obtener todos los servicios
export const getAllBarberServices = async (): Promise<CustomResponseDTO<BarberServiceResponseDTO[]>> => {
  const response = await axios.get<CustomResponseDTO<BarberServiceResponseDTO[]>>(`${API_URL}/all`);
  return response.data;
};

// Crear un nuevo servicio
export const createBarberService = async (
  serviceData: BarberServiceRequestDTO
): Promise<CustomResponseDTO<BarberServiceResponseDTO>> => {
  const response = await axios.post<CustomResponseDTO<BarberServiceResponseDTO>>(`${API_URL}/create`, serviceData);
  return response.data;
};

// Actualizar un servicio existente
export const updateBarberService = async (
  id: number,
  updatedData: BarberServiceRequestDTO
): Promise<CustomResponseDTO<BarberServiceResponseDTO>> => {
  const response = await axios.put<CustomResponseDTO<BarberServiceResponseDTO>>(`${API_URL}/update/${id}`, updatedData);
  return response.data;
};

// Eliminar un servicio
export const deleteBarberService = async (
  id: number
): Promise<CustomResponseDTO<null>> => {
  const response = await axios.delete<CustomResponseDTO<null>>(`${API_URL}/delete/${id}`);
  return response.data;
};
