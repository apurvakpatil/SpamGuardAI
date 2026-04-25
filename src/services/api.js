import axios from 'axios';

const API_URL = 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const checkMessage = async (message, user_id) => {
  try {
    const response = await api.post('/predict', { message, user_id });
    return response.data;
  } catch (error) {
    console.error("Error predicting message:", error);
    // Return a mock response or throw error based on requirements
    throw error;
  }
};

export const getHistory = async (user_id) => {
  try {
    const response = await api.get(`/history/${user_id}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching history:", error);
    return [];
  }
};
