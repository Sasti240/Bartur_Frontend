import axios from 'axios';
import { ClientResponseDTO,ClientRequestDTO } from '../models/ClientResponseDTO';
import { CustomResponseDTO } from '../models/CustomResponseDTO';

const API_URL = 'http://localhost:8080/api/clients';

// Crear cliente
export const createClient = async (clientData: ClientRequestDTO): Promise<CustomResponseDTO<ClientResponseDTO>> => {
  const response = await axios.post(`${API_URL}/create`, clientData);
  return response.data;
};

// Obtener cliente por ID
export const getClientById = async (id: number): Promise<CustomResponseDTO<ClientResponseDTO>> => {
  const response = await axios.get(`${API_URL}/get/${id}`);
  return response.data;
};

// Obtener todos los clientes
export const getAllClients = async (): Promise<CustomResponseDTO<ClientResponseDTO[]>> => {
  const response = await axios.get(`${API_URL}/all`);
  return response.data;
};

// Actualizar cliente
export const updateClient = async (
  id: number,
  updatedClientData: ClientRequestDTO
): Promise<CustomResponseDTO<ClientResponseDTO>> => {
  const response = await axios.put(`${API_URL}/update/${id}`, updatedClientData);
  return response.data;
};

// Eliminar cliente
export const deleteClient = async (id: number): Promise<CustomResponseDTO<null>> => {
  const response = await axios.delete(`${API_URL}/delete/${id}`);
  return response.data;
};
