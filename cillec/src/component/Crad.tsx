import React from 'react'


interface CradProps  {
    h : string;
    p : string;
    no: string;
}


const Crad:React.FC<CradProps> = ({h,p,no}) => {
    return (



        <div className='mb-6 hover:scale-105 duration-200  shadow-2xl'>

            <div className=' bg-primery-200 w-[260px] h-[180px] rounded-t-2xl p-4 '>
                
                <div className=' mb-6 text-[16px] text-white  '> Installation Guide</div>
                <div className=' mb-9 text-4xl'>{no}</div>
                <div className=' text-2xl'> {h}</div>
                 <hr className='mt-1'/>
            </div>
                   
            <div className='overflow-y-auto bg-primery-200 w-[260px] h-[180px] rounded-b-2xl p-4'>
                <div className=' font-semibold text-[16px]'></div>
                <div className=' text-[16px] text-primery-100'>
                   {p}</div>
            </div>


        </div>




    )
}

export default Crad