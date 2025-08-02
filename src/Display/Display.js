import React, { useEffect, useState } from "react";
export default function Display(){
    const [count, setCount] = useState(0);

    useEffect(() => {
        setTimeout(() =>{
        setCount((count) => count - 1);
        });
    },[]);
    
    return (
        <div>
           <h1>The count is{count}.</h1>
    <button onClick={() =>setCount(count+1)}>+</button>
    <button onClick={() =>{if(count>0)setCount(count-1)}}>-</button>
        </div>
    )    
    
};