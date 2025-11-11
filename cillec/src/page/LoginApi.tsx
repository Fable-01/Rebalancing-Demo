// import React from 'react'
// import useFormStore from '../store/useFormStore'
// import { sendForm } from '../api/login'



const LoginApi = () => {
//   const { form, setForm } = useFormStore()

//   const hldForm = (e) => {
//     const { name, value } = e.target
//     setForm({
//       ...form,
//       [name]: value,
//     })
//     console.log(name, value)
//   }

//   const hldSubmit = async(e) => {
//     e.preventDefault()
//     console.log('ส่งข้อมูล:', form)
//     sendForm(form)

    
    
//   }

  return (
    <div className='flex justify-center items-center h-[800px]'>
      <div className='w-[700px] h-[700px] bg-primery-50 flex text-primery-100 ustify-center p-4'>
<div>
  
      <div className=" mb-2 text-2xl font-semibold">  🪙 User Guide for XRP DEMO Rebalance </div>

<div className="font-semibold">🔹 1. Home Page</div>

Displays the current price information of the XRP/USDT pair.

XRP Price Now: The current market price of XRP.

Different Now: The price difference from the latest rebalance point (positive/negative value in USDT).

 <div className=" font-semibold mt-2">🔹 2. “Buy/Sell for Rebalance” Button </div>

Click this button to execute a Rebalance operation.
The system will automatically buy or sell XRP according to the set strategy to bring your portfolio back into balance.
</div>



        {/* <form onSubmit={hldSubmit}>
          <div className='flex justify-end px-3 mb-7'>
            <div>
              <p>Exchange</p>
              <select
                name='exchange'
                onChange={hldForm}
                value={form.exchange}
                className='bg-gray-300 w-[130px] h-[50px]'
              >
                <option value='mexc'>mexc</option>
              </select>
            </div>
          </div>

          <div className='justify-center flex'>
            <div>
              <div>
                <p>Name</p>
                <input
                  className='bg-gray-500 w-[500px] h-[55px] text-3xl'
                  type='text'
                  name='name'
                  value={form.name}
                  onChange={hldForm}
                />
              </div>
              <div>
                <p>API Key</p>
                <input
                  className='bg-gray-500 w-[500px] h-[55px] text-3xl'
                  type='text'
                  name='apikey'
                  value={form.apikey}
                  onChange={hldForm}
                />
              </div>
              <div>
                <p>Secret Key</p>
                <input
                  className='bg-gray-500 w-[500px] h-[55px] text-3xl'
                  type='text'
                  name='secretkey'
                  value={form.secretkey}
                  onChange={hldForm}
                />
              </div>
            </div>
          </div>

          <div className='flex justify-between px-7 mt-10'>
            <div>
              <p>First-asset</p>
              <select
                className='bg-gray-300 w-[130px] h-[50px]'
                name='firstasset'
                value={form.firstasset}
                onChange={hldForm}
              >
                <option value='XRP'>XRP</option>
                <option value='ETH'>ETH</option>
              </select>
            </div>

            <div>
              <p>Second-asset</p>
              <select
                className='bg-gray-300 w-[130px] h-[50px]'
                name='secondasset'
                value={form.secondasset}
                onChange={hldForm}
              >
                <option value='USDT'>USDT</option>
                <option value='USDC'>USDC</option>
              </select>
            </div>

            <div>
              <p>Amount-money</p>
              <input
                placeholder='amount'
                onChange={hldForm}
                name='amountmoney'
                type='number'
                value={form.amountmoney}
                className='bg-gray-300 w-[130px] h-[50px]'
              />
            </div>
          </div>

          <div className='flex justify-end mt-3'>
            <button className='p-2 bg-amber-600' type='submit'>
              Submit
            </button>
          </div>
        </form> */}
      </div>
    </div>
  )
}

export default LoginApi
