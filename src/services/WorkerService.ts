import axios from 'axios';
import { WorkerResponseDTO,WorkerRequestDTO } from '../models/WorkerResponseDTO';
import { CustomResponseDTO } from '../models/CustomResponseDTO';

const API_URL = 'http://localhost:8080/api/workers';

// Crear trabajador
export const createWorker = async (dto: WorkerRequestDTO): Promise<CustomResponseDTO<WorkerResponseDTO>> => {
  const response = await axios.post(`${API_URL}/create`, dto);
  return response.data;
};

// Obtener trabajador por ID
export const getWorkerById = async (id: number): Promise<CustomResponseDTO<WorkerResponseDTO>> => {
  const response = await axios.get(`${API_URL}/get/${id}`);
  return response.data;
};

// Obtener todos los trabajadores
export const getAllWorkers = async (): Promise<CustomResponseDTO<WorkerResponseDTO[]>> => {
  const response = await axios.get(`${API_URL}/all`); 
  return response.data;
};

// Actualizar trabajador
export const updateWorker = async (
  id: number,
  updatedData: WorkerRequestDTO
): Promise<CustomResponseDTO<WorkerResponseDTO>> => {
  const response = await axios.put(`${API_URL}/update/${id}`, updatedData);
  return response.data;
};

// Eliminar trabajador
export const deleteWorker = async (id: number): Promise<CustomResponseDTO<null>> => {
  const response = await axios.delete(`${API_URL}/delete/${id}`);
  return response.data;
};
