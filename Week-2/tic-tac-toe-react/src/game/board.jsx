import { useState } from 'react';
import Square from './square';

const winningLines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

const Board = () => {
    const [state, setState] = useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = useState(true);

    const winner = winningLines.reduce((result, [a, b, c]) => {
        if (result || !state[a] || state[a] !== state[b] || state[a] !== state[c]) {
            return result;
        }
        return state[a];
    }, null);

    const isDraw = !winner && state.every(Boolean);

    const handleClick = (index) => {
        if (state[index] || winner || isDraw) {
            return;
        }

        const newState = [...state];
        newState[index] = isXTurn ? 'X' : 'O';
        setState(newState);
        setIsXTurn((turn) => !turn);
    };

    const resetGame = () => {
        setState(Array(9).fill(null));
        setIsXTurn(true);
    };

    return (
        <div className="Board-container">
            <h3>
                {winner ? `Player ${winner} won the game!` : isDraw ? 'Game draw!' : `Player ${isXTurn ? 'X' : 'O'} turn`}
            </h3>
            {[0, 3, 6].map((row) => (
                <div className="Board-row" key={row}>
                    {[0, 1, 2].map((column) => {
                        const index = row + column;
                        return <Square key={index} onClick={() => handleClick(index)} value={state[index]} />;
                    })}
                </div>
            ))}
            {(winner || isDraw) && <button onClick={resetGame}>Play again</button>}
        </div>
    );
};

export default Board;