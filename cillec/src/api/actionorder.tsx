import axios from 'axios';

export const buyOrder = async (form: Record<number,any>) => {
  
  const res = await axios.post('http://localhost:3000/api/neworder/buy',form);
  return res.data;
};

export const sellOrder = async (form: Record<number,any>) => {
  const res = await axios.post('http://localhost:3000/api/neworder/sell',form);
  return res.data;
};

export const getOrder =async ()=>{
const res = await axios.get('http://localhost:3000/api/getorder')
return res.data;

}

export const deleteOrders = async()=>{
const res = await axios.delete('http://localhost:3000/api/deleteorder')
return res.data;

}