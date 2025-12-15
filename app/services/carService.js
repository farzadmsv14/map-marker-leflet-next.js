// services/carService.js
import axios from 'axios';

const URL = 'https://mocki.io/v1/eb352d11-617c-4b5e-bfa5-b060d4353452';

export const getCars = async () => {
  const { data } = await axios.get(URL);
  return Array.isArray(data) ? data : [data];
};
