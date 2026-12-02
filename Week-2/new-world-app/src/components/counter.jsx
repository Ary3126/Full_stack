import { useState } from 'react';

const Counter = () => {
    const [count,setCount]=useState(0);
    console.log(count);
    const character = count % 2 === 0 ? 'Even' : 'Odd';
    return (
        <div className="">
            <p>Counter - {count}</p>
            <p>counter is {character}</p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={()=>setCount(count-1)}>Decrement</button>
        </div>
    );
};

export default Counter;
