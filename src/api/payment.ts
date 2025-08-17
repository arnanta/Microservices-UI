import axios from "axios";

const API_URL = "/api/payments";

export const createPayment = async (
  token: string,
  amount: number,
  description: string
) => {
  const response = await axios.post(
    `${API_URL}/payments`,
    {
      amount,
      description,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

export const getPayments = async (token: string) => {
  const response = await axios.get(`${API_URL}/payments`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
