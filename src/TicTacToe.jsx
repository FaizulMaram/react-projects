import { useState } from "react";

const TicTacToe = () => {
  const [matrix, setMatrix] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);
  const [isDraw, setIsDraw] = useState(false);

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (board) => {
    for (let combo of winningCombinations) {
      const [a, b, c] = combo;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (matrix[index] || winner || isDraw) return;

    const newMatrix = [...matrix];
    newMatrix[index] = currentPlayer;
    setMatrix(newMatrix);

    const gameWinner = checkWinner(newMatrix);
    if (gameWinner) {
      setWinner(gameWinner);
    } else if (newMatrix.every((cell) => cell !== null)) {
      // All boxes filled & no winner
      setIsDraw(true);
    } else {
      setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
    }
  };

  const handleReset = () => {
    setMatrix(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
    setIsDraw(false); // reset draw state too
  };

  return (
    <div>
      <h2>Game Board</h2>
      <div className="board">
        {matrix.map((value, index) => (
          <div
            className="box"
            key={index}
            onClick={() => handleClick(index)}
          >
            {value}
          </div>
        ))}
      </div>

      <div className="game-info">
        {winner && <h2>🏆 Winner is: {winner}</h2>}
        {!winner && !isDraw && <h3>Next Player: {currentPlayer}</h3>}
        {isDraw && <h2>🤝 It's a Draw!</h2>}
      </div>

      <button className="reset-button" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
