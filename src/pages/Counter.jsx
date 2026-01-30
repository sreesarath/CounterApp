import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, decrementByAmount, increment, incrementByAmount, reset } from '../Redux/Slice/CounterSlice'
import { useState } from 'react'


const Counter = () => {
  const count=useSelector(val=>val.counter.count)
  const [addAmount,setAddAmount]=useState("")
  const [minusAmount,setMinusAmount]=useState("")
  const dispatch=useDispatch()
  console.log(count);
  
  return (
    <>
      <div className='container-fluid d-flex align-items-center justify-content-center min-vh-100 bg-dark'>
          
          
          <div className='col-12 col-sm-8 col-md-6 col-lg-6  text-light rounded border border-1 p-5'>

            <div className='text-center'>

              <h1 className='mb-3'>Counter</h1>
              <h3 className='mb-4'>{count}</h3>

              
              <div className='d-flex flex-wrap justify-content-between '>

                
                <button onClick={()=>{dispatch(decrement())}} className='btn btn-danger px-4' >
                  - Decrement
                </button>

                

                <button onClick={()=>{dispatch(reset())}} className='btn btn-info px-4' >
                  Reset
                </button>

                <button onClick={()=>{dispatch(increment())}} className='btn btn-success px-4' >
                  + Increment
                </button>


              </div>
              <div className='d-flex align-items-center justify-content-center gap-3'>
                <div className='w-100 d-flex gap-3  my-5'>
                <input value={addAmount}  onChange={(e)=>{setAddAmount(e.target.value)}} type="text" className='form-control w-35' />
                <button onClick={()=>{dispatch(incrementByAmount(addAmount)); setAddAmount("")}} className='btn btn-primary w-15'>ADD</button>

              </div>
              <div className='w-100 d-flex gap-3  my-3'>
                <input value={minusAmount}  onChange={(e)=>{setMinusAmount(e.target.value)}} type="text" className='form-control w-35' />
                <button onClick={(e)=>{dispatch(decrementByAmount(minusAmount)); setMinusAmount("")}} className='btn btn-primary w-15'>Minus</button>

              </div>
              </div>
              

            </div>

          </div>

        </div>
    </>
  )
}

export default Counter