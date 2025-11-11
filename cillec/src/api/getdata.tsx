import axios from 'axios';

export const getTicker = async () => {
  const res = await axios.get('http://localhost:3000/api/ticker');
  return res.data;
};
export const getBalance = async () => {
  const res = await axios.get('http://localhost:3000/api/balance');
  return res;
};