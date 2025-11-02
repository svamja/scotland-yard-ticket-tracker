'use client';

import { useGame } from '../context/GameContext';
import { TICKET_NAMES } from '../constants';

export default function MoveHistory() {
  const { gameState } = useGame();
  const { moves, players } = gameState;

  if (moves.length === 0) {
    return (
      <div className="border rounded-lg p-4">
        <h3 className="font-bold text-lg mb-3">Move History</h3>
        <p className="text-gray-500 italic">No moves yet</p>
      </div>
    );
  }

  // Group moves by round
  const movesByRound: { [key: number]: typeof moves } = {};
  
  moves.forEach(move => {
    const player = players.find(p => p.id === move.playerId);
    if (!player) return;
    
    // Calculate which round this move belongs to
    // Each round has 6 moves (one for each player)
    const roundNumber = Math.floor(moves.indexOf(move) / players.length) + 1;
    
    if (!movesByRound[roundNumber]) {
      movesByRound[roundNumber] = [];
    }
    
    movesByRound[roundNumber].push(move);
  });

  return (
    <div className="border rounded-lg p-4">
      <h3 className="font-bold text-lg mb-3">Move History</h3>
      
      <div className="space-y-4">
        {Object.entries(movesByRound)
          .sort((a, b) => Number(b[0]) - Number(a[0])) // Sort by round number (descending)
          .map(([round, roundMoves]) => (
            <div key={round} className="border-t pt-2">
              <h4 className="font-semibold mb-2">Round {round}</h4>
              <ul className="space-y-1">
                {roundMoves.map((move, index) => {
                  const player = players.find(p => p.id === move.playerId);
                  return (
                    <li key={index} className="text-sm">
                      <span className={player?.isMrX ? 'text-red-600 font-medium' : 'text-blue-600 font-medium'}>
                        {player?.name}
                      </span>
                      : Used {TICKET_NAMES[move.ticketUsed]} ticket to move from node {move.fromNode} to {move.toNode}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
      </div>
    </div>
  );
}
