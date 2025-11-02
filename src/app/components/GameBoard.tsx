'use client';

import { useGame } from '../context/GameContext';
import PlayerTickets from './PlayerTickets';
import MoveForm from './MoveForm';
import MoveHistory from './MoveHistory';

export default function GameBoard() {
  const { gameState, resetGame } = useGame();
  const { players, currentPlayerIndex } = gameState;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Scotland Yard Ticket Tracker</h1>
        <button
          onClick={resetGame}
          className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Reset Game
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {players.map((player) => (
          <PlayerTickets
            key={player.id}
            player={player}
            isCurrentPlayer={player.id === currentPlayerIndex}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MoveForm />
        <MoveHistory />
      </div>
    </div>
  );
}
