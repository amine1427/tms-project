export const API_PREFIX = import.meta.env.VITE_API_PREFIX || '/api';

export const endpoints = {
  missions: `${API_PREFIX}/fleet/missions`,
  drivers: `${API_PREFIX}/transport-service/drivers`,
  vehicles: `${API_PREFIX}/transport-service/vehicles`,
};
