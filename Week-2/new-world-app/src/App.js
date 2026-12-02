import React from 'react';
import Header from './components/Header';
import Todoitem from './components/Todoitem';
import Button from './components/Button';
import Counter from './components/counter';
import './App.css';

const App = () => {
  return (
    <div className="todo-container">
      <Counter />
      <Header  title="My TO-DO List" />
      <Todoitem  txt="Eat" />
      <Todoitem  txt="Sleep" />
      <Todoitem  txt="Play" />
      <Todoitem  txt="Work" />
      <Todoitem  txt="Study" />
      <Button />
    </div>
  );
};

export default App;
