import React, { useEffect, useState } from 'react';

const Mycomp = () => {
    const [count, setCount] = useState(0);
    const[count2,setCount2]=useState(0);
    useEffect(() => {
        console.log('Mycomp component mounted');
         return function(){
              console.log('App component unmounted');
            }
    }, [count,count2]);

    useEffect(() => {
        console.log('Count updated:', count);
        return function(){
      console.log('App component unmounted');
    }
    }, [count,count2]);

    return <div>
        <h1>Welcome to My Component</h1>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <p>Count2: {count2}</p>
        <button onClick={() => setCount2(count2 + 1)}>Increment Count2</button>
    </div>;
}

export default Mycomp;
