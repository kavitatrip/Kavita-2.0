import React, { useState } from 'react';
import './tictactoe.css';

const TicTacToe = () => {
    
    const [enteredValue, setEnteredValue] = useState(Array(9).fill(null));
    const [isNext, setIsNext] = useState(true);

    const handleClick = (index) => {
        const newValue = [...enteredValue];
        newValue[index] = isNext ? 'X' : 'O';
        setEnteredValue(newValue);
        setIsNext(!isNext);

         console.log('Click!!');
    };


  return (
    <div className='board'>
        {enteredValue.map((value, index) => (
          console.log(index, value, enteredValue),
            <div className='cell'>  
            <button  key={index} onClick={() => handleClick(index)}>{value}</button>
            </div>
        ))}
    </div>
  )
    
  }

export default TicTacToe

// import React, { useState } from "react";

// export default function TicTacToe() {
//   const [squares, setSquares] = useState(Array(9).fill(null));
//   const [isXNext, setIsXNext] = useState(true);

//   // Function to handle square click
//   const handleClick = (index) => {
//     // Ignore click if square already filled or game over
//     if (squares[index] || calculateWinner(squares)) return;

//     const newSquares = [...squares];
//     newSquares[index] = isXNext ? "X" : "O";
//     setSquares(newSquares);
//     setIsXNext(!isXNext);
//   };

//   // Function to reset game
//   const handleReset = () => {
//     setSquares(Array(9).fill(null));
//     setIsXNext(true);
//   };

//   // Check winner
//   const winner = calculateWinner(squares);
//   const status = winner
//     ? `Winner: ${winner}`
//     : squares.every(Boolean)
//     ? "It's a Draw!"
//     : `Next Player: ${isXNext ? "X" : "O"}`;

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <h1 className="text-2xl font-bold mb-4">Tic Tac Toe</h1>
//       <div className="grid grid-cols-3 gap-2">
//         {squares.map((value, index) => (
//           <button
//             key={index}
//             onClick={() => handleClick(index)}
//             className="w-20 h-20 border-2 border-gray-700 text-3xl font-bold flex items-center justify-center hover:bg-gray-100"
//           >
//             {value}
//           </button>
//         ))}
//       </div>
//       <p className="mt-4 text-lg font-medium">{status}</p>
//       <button
//         onClick={handleReset}
//         className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//       >
//         Reset Game
//       </button>
//     </div>
//   );
// }

// // Helper function to calculate winner
// function calculateWinner(squares) {
//   const lines = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6],
//   ];

//   for (let [a, b, c] of lines) {
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a];
//     }
//   }
//   return null;
// }
