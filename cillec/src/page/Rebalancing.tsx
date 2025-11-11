
import { useEffect, useState } from "react";
import { getBalance, getTicker } from '../api/getdata';
import ButtonRe from '../component/ButtonRe';


interface Asset {
  asset: string;
  free: number;
}

const Rebalancing = () => {



  const [getAskPrice, setGetAskPrice] = useState();
  const [getBidPrice, setGetBidPrice] = useState();
  const [getLastPrice, setGetLastPrice] = useState();

  const [XRP, setXRP] = useState<Asset | null>(null);
  const [USDT, setUSDT] = useState<Asset | null>(null);




  const hldGetTicker = async () => {
    try {
      const res = await getTicker();
      const priceAsk = (res.askPrice)
      const priceBid = (res.bidPrice)
      const priceLast = (res.lastPrice)


      setGetAskPrice(priceAsk)
      setGetBidPrice(priceBid);
      setGetLastPrice(priceLast);
    } catch (error) {
      console.error(error);
    }
  };

  const hldGetBalance = async () => {
    try {
      const res = await getBalance();

      const balances = res.data.balances;
      setXRP(balances.find((item:any) => item.asset === "XRP"));
      setUSDT(balances.find((item:any) => item.asset === "USDT"));
      console.log(res);

    } catch (error) {
      console.error(error);
    }
  };






  useEffect(() => {

    const interval = setInterval(() => {
      hldGetTicker();
    }, 3000); // ทุก 3 วินาที

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {

    const interval = setInterval(() => {
      hldGetBalance();
    }, 10000); // ทุก 10 วินาที

    return () => clearInterval(interval);
  }, []);

  // const XRP = Balance1?.find((item) => item.asset === "XRP")
  // const USDT = Balance1?.find((item) => item.asset === "USDT")

const lastPrice: number = getLastPrice ?? 0;
const xrpFree: number = XRP?.free ?? 0;

const deffprice1: number = lastPrice * xrpFree;
const deffprice: number = deffprice1 - 350;

  // console.log(XRP);

  return (
    <div className=' w-[1900px] h-[900x]'>

      <div className=' flex '>

        <div className=' w-[990px] h-[540px] caret-amber-200 flex justify-center items-center'>
          <div>
            <div className=' text-primery-50 text-4xl font-semibold mb-5'>{XRP?.asset} Price Now <span>{getLastPrice} </span></div>


            <div className=' text-[20px] text-primery-50'>different now</div>

            {
              getLastPrice && XRP
                ? <div className='flex gap-2 items-center '>
                  <div className=' text-3xl'>
                    {(deffprice.toPrecision(2))} USDT
                  </div>

                  <ButtonRe deffprice={deffprice} deffprice1={deffprice1} askprice={getAskPrice} bidprice={getBidPrice} onFinish={hldGetBalance} />

                </div>
                :
                <div>Lodeing</div>

            }

          </div>
        </div>
        <div className=' w-[990px] h-auto flex items-center'>

          <div className=''>

            <div className='bg-primery-50 '>
              <div className=' bg-primery-50 '>

                {
                  XRP && getLastPrice
                    ? <div className=' text-3xl text-primery-100 flex '>
                      <div className='mr-2 bg-primery-200 p-4  w-[120px] font-semibold'>BASE</div>
                      <div className='px-6  p-4'>   {XRP.asset} </div>
                      <div className=' font-semibold  p-4 w-[180px]'>{Number(XRP.free * getLastPrice).toFixed(2)}</div>
                    </div>
                    : <div>Lodeing</div>

                }

              </div>
              <div className=' bg-primery-50 border border-primery-100 '>

                {
                  USDT
                    ? <div className=' text-3xl text-primery-100  flex '>
                      <div className='mr-2 p-4 bg-primery-200 w-[120px]  font-semibold'>Quote</div>
                      <div className='px-2 p-4 mr-4'>   {USDT.asset}  </div>
                      <div className=' font-semibold p-4  w-[200px]  '>{Number(USDT.free).toFixed(2)}</div>
                    </div>
                    : <div>Lodeing</div>

                }
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  )
}

export default Rebalancing