import React, { useEffect, useState } from 'react'
import { buyOrder, getOrder, sellOrder, deleteOrders } from '../api/actionorder';



interface ButtonReProps {

deffprice1:number;
deffprice:number;
askprice:any;
bidprice:any;
onFinish:any;


}


const ButtonRe:React.FC<ButtonReProps> = ({deffprice1, deffprice, askprice, bidprice, onFinish }) => {
  const obj = {
    deffprice1:deffprice1,
    deffprice: deffprice,
    askprice: askprice,
    bidprice: bidprice

  }

  const [order, setOrder] = useState([])


  useEffect(() => {

  
   const interval = setInterval(() => {
        hldGetOrder()
    }, 10000); // ทุก 10 วินาที

    return () => clearInterval(interval); 
  }, [])


  const hldGetOrder = async () => {
    try {

      const order = await getOrder()
      // console.log(order.Respornt );
      setOrder(order.Respornt)

    } catch (error) {
      console.log(error);

    }



  }

  const hldRe = async () => {
    try {
      console.log();
      if (order.length > 0) {
        await deleteOrders()
        return console.log('pls ckike again');
        
      }

      if (deffprice < 0) {
        const res = await buyOrder(obj)


        setTimeout(() => {
          onFinish();
        }, 1000);

        return console.log(res);
      }
      if (deffprice > 0) {

        const res = await sellOrder(obj)


        setTimeout(() => {
          onFinish();
        }, 1000);

        return console.log(res);

      }




    } catch (error) {
      console.error(error);
    }
  };


  return (<>

{deffprice < 0 

      ?  
      <button
      onClick={hldRe}
      className={`bg-primery-300 text-white font-semibold px-3 py-2 rounded-3xl w-[180px] h-[45px]`}
      >Buy for Rebalance</button> 
      
      :
       <button
      onClick={hldRe}
      className={`bg-primery-50 text-primery-100 font-semibold px-3 py-2 rounded-3xl w-[180px] h-[45px]`}
      >Sell for Rebalance</button>
      
      }

   



      </>

  )
}

export default ButtonRe