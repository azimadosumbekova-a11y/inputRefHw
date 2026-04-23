import React, { useState, useRef } from 'react'
import"./style.css" 

const InputControl = () => {
  const inputRef = useRef(null)
  const inputFocus = () => {
    if(inputRef.current) {
      inputRef.current.focus() 
    }
  }
  const inputClier = () => {
    if( inputRef.current){
      inputRef.current.value = ""
    }
  }
  const inputDemo = () => {
    if(inputRef.current){
      inputRef.current.value = "Hello React"
      inputRef.current.focus () 
    }
    }
  
  return (
    <div className='input_conteiner'>
    <input   className='input_inner' ref={inputRef} placeholder='Введите текст '></input>
    <div className='btn'>
        <button  className='focus' onClick={inputFocus} >focus</button>
        <button className='clier' onClick={inputClier}>clier</button>
        <button className=' demo' onClick={inputDemo}>Fill Demo</button>
    </div>
      
    </div>
  )
}

export default InputControl
