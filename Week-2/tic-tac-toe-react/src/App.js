import React from 'react';
import './App.css';
import Board from './game/board'; 

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <p>
          Tic Tac Toe Game
        </p>
        <Board />
      </header>
    </div>
  );
}

export default App;
