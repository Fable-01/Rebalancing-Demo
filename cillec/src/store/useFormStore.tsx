import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useFormStore = create(
  persist(
    (set) => ({
      form: {
        exchange: 'mexc',
        name: '',
        apikey: '',
        secretkey: '',
        firstasset: 'XRP',
        secondasset: 'USDT',
        amountmoney: 300,
      },
      setForm: (newForm:any) => set({ form: newForm }),
    }),
    { name: 'form-store' } // เก็บใน localStorage
  )
)

export default useFormStore
