import React, { useEffect } from 'react'

const Button = (props) => {
    
    const handleCounter = () => {
        props.handleCounter(props.action);
    }
    return (
        <button className='p-4 bg-slate-500 hover:bg-slate-200 rounded-sm m-4' onClick={handleCounter}>{props.children}</button>
    )
}

export default Button