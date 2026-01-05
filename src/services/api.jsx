import axios from 'axios';

const API_URL = "http://localhost:5000/api"; // Backend URL

export const submitAdmissionForm = async (formData) => {
  try {
    const response = await axios.post(`${API_URL}/admissions`, formData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};
