import React from "react";

const Todoitem = (props) => {
    return (
        <li className="todo-item">
            {props.completed ? <></>:<input type="checkbox" />}
            <p>{props.txt}</p>
            <p>...</p>
        </li>
    );
};

export default Todoitem;