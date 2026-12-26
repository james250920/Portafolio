import axios from 'axios';
import type { ContactMessage } from './model';

const API_URL = `https://${import.meta.env.VITE_URL_Api}`;

export class TooManyMessagesError extends Error {}

// The server builds the email and chooses the recipient: the browser only sends the form
export const sendContactMessage = async (message: ContactMessage): Promise<void> => {
  try {
    await axios.post(`${API_URL}/contact`, message);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 429) {
      throw new TooManyMessagesError();
    }
    throw error;
  }
};
