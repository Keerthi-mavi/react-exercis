import React, { useState } from 'react'
import Button from '../Components/Button'

const Counter = () => {
  const [ctr, setCtr] = useState(0);
  const handleCounter = (action) => {
    setCtr(prev => action == 'inc' ? prev+1 : prev-1);
  }
  return (
    <div className='w-[100%] h-[calc(100%-68px)] bg-stone-100 flex justify-center items-center'>
      <section className='flex justify-center items-center w-[36rem] p-11 h-[5.5rem] bg-stone-300 '>
        <Button handleCounter={handleCounter} action="inc">Increment</Button>
        <span className='py-4 m-4'>{ctr}</span>
        <Button handleCounter={handleCounter} action="dec">Decrement</Button>
      </section>
    </div>
  )
}

export default Counter