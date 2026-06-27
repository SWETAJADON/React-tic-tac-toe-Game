import React, { useState } from "react";
import Square from "./Square";



const Board = () => {

    const [state, setState] = useState(Array(9).fill(null));
    const [isXTurn, setIsXTurn] = useState(true);

    //Function for click handle
    function handleClick(index) {

        const copyState = [...state];

        if (copyState[index] !== null) {
            return;
        }

        copyState[index] = isXTurn ? "X" : "O";

        setState(copyState);

        setIsXTurn(!isXTurn);
    }

    //Components for Winning state
    const Winnerlogic = () => {
        const checkWinner = [
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,4,8],
            [2,4,6],
            [1,4,7],
            [0,3,6],
            [2,5,8],
        ];

        for(let logic of checkWinner){
            const[a,b,c] = logic;

            if (
                state[a] !== null && state[a] === state[b] && state[a] === state[c]
            ) {
                
            return state[a]; //X or O
            }
        }

    return null;
        
}

//componets for Resetgame
const ResetGame = () => {
    setState(Array(9).fill(null));
    setIsXTurn(true);
};

//calling winner component and draw game logic
const winner = Winnerlogic();  
const isDraw = !winner && state.every((square) => square !== null);
if(winner){
    return (
    <div className="winner">
    <h1 className="h1">Result Of Game</h1>
    <h2>Winner is {winner}</h2>
    <button className ="new-game" onClick={ResetGame}>New Game</button>
    </div>
    )
} 

if(isDraw){
    return( 
        <div className="winner">
        <h1 className="h1">Result Of Game</h1>
        <h2>Match is draw!</h2>
        <button className ="new-game" onClick={ResetGame}>New Game</button>
        </div>
    )
}

//returning main component Board
    return (    
        <div className="board-container">
            <h1 className="h1">Lets play Game!</h1>
            <h2 className={isXTurn ? "turn-x" : "turn-o"}>
                  {isXTurn ? "Please Move X Turn" : " Please Move O Turn"}
            </h2>
         <div className="row-container">
                <Square value={state[0]} onClick={() => handleClick(0)} />
                <Square value={state[1]} onClick={() => handleClick(1)} />
                <Square value={state[2]} onClick={() => handleClick(2)} />
            </div>

            <div className="row-container">
                <Square value={state[3]} onClick={() => handleClick(3)} />
                <Square value={state[4]} onClick={() => handleClick(4)} />
                <Square value={state[5]} onClick={() => handleClick(5)} />
            </div>

            <div className="row-container">
                <Square value={state[6]} onClick={() => handleClick(6)} />
                <Square value={state[7]} onClick={() => handleClick(7)} />
                <Square value={state[8]} onClick={() => handleClick(8)} />
            </div>
            
         <button className="new-game" onClick={ResetGame}>Reset Game</button>   
        </div>
        
    );
};

export default Board;