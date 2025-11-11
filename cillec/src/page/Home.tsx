// import React from 'react'
import Crad from '../component/Crad'

const Home = () => {
  return (
    <div >
        <div className='text-center py-10 text-primery-50' >
        <span className=' text-4xl font-bold'>XRP Rebalance Web</span>
        <div className=' text-2xl font-semibold'>  Application — User Guide </div> 
         
         </div>






    <div className='p-4 flex justify-center'>

    
      <div className=' bg-red-500 rounded-2xl text-white p-2 mb-10'>
        <div> ⚠️ Disclaimer </div>

        This is an XRP rebalancing web tool. The creator takes no responsibility
        for any losses or damages that may occur from its use. Please use at your own risk.
      </div>

    </div>





<div className='flex gap-4 justify-center'>  


<Crad no={'01'} h={'Installation'} p={' Download the Rebalance Folder Clone or download the rebalace folder from GitHub. Open Both Folders After downloading, you will see two folders inside. Navigate into each of them and follow the steps below. Running the Project'} />
<Crad no={'02'} h={'Server'} p={'Open the server folder in your terminal (CMD).  Run the following command to start the backend:  npx nodemon app.js'} />
<Crad no={'03'} h={'Client'} p={'Open the client folder in your terminal.Run the following command to start the frontend:npm run dev'} />
<Crad no={'04'} h={'Configuration'} p={'Go to the server folder. Open the .env file.  Add your API Key in the designated field.'} />
<Crad no={'05'} h={'Trading Setup'} p={'Before you start trading: Decide the total amount you want to trade. Divide it by two — this is the amount the bot will use for rebalancing. Once everything is set up, your XRP Rebalance system is ready to use! '} />
</div>




</div>
  )
}

export default Home