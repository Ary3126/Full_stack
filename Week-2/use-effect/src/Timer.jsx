import React, {useEffect, useState} from 'react';

const Timer = () => {
    const[time,setTime]=useState(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setTime(prevTime => prevTime + 1);
        }, 1000);

        return () => {
            clearInterval(interval);
        };
    }, [time]);

    return(
        <div>
            <h1>Stop watch</h1>
            <p>Time: {time}</p>
        </div>
    );
};

export default Timer;