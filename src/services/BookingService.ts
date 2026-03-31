// src/services/bookingService.ts

import axios from "axios";
import { BookingResponseDTO,BookingRequestDTO } from '../models/BookingResponseDTO';
import { CustomResponseDTO } from '../models/CustomResponseDTO';

const BASE_URL = 'http://localhost:8080/api/bookings';

// Crear una nueva reserva
export const createBooking = async (
  bookingData: BookingRequestDTO
): Promise<CustomResponseDTO<BookingResponseDTO>> => {
  const response = await axios.post(`${BASE_URL}/create`, bookingData);
  return response.data;
};

// Obtener todas las reservas de un cliente
export const getBookingsByClient = async (
  clientId: number
): Promise<CustomResponseDTO<BookingResponseDTO[]>> => {
  const response = await axios.get(`${BASE_URL}/client/${clientId}/all`);
  return response.data;
};

// Obtener todas las reservas de un trabajador por fecha
export const getWorkerBookingsByDate = async (
  workerId: number,
  date: string
): Promise<CustomResponseDTO<BookingResponseDTO[]>> => {
  const response = await axios.get(`${BASE_URL}/worker/${workerId}/date`, {
    params: { date }
  });
  return response.data;
};

// Cancelar una reserva
export const cancelBooking = async (
  bookingId: number
): Promise<CustomResponseDTO<BookingResponseDTO>> => {
  const response = await axios.put(`${BASE_URL}/${bookingId}/cancel`);
  return response.data;
};
