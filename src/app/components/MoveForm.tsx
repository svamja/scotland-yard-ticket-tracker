'use client';

import { useState } from 'react';
import { TicketType } from '../types';
import { TICKET_NAMES } from '../constants';
import { useGame } from '../context/GameContext';

export default function MoveForm() {
  const { gameState, makeMove } = useGame();
  const currentPlayer = gameState.players[gameState.currentPlayerIndex];
  
  const [ticketUsed, setTicketUsed] = useState<TicketType>('taxi');
  const [fromNode, setFromNode] = useState<string>('');
  const [toNode, setToNode] = useState<string>('');
  const [error, setError] = useState<string>('');

  // Get available tickets for the current player
  const availableTickets = Object.entries(currentPlayer.tickets)
    .filter(([, count]) => count > 0)
    .map(([ticket]) => ticket as TicketType);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate inputs
    if (!fromNode || !toNode) {
      setError('Please enter both starting and destination nodes');
      return;
    }
    
    const fromNodeNum = parseInt(fromNode, 10);
    const toNodeNum = parseInt(toNode, 10);
    
    if (isNaN(fromNodeNum) || isNaN(toNodeNum)) {
      setError('Nodes must be valid numbers');
      return;
    }
    
    if (fromNodeNum < 1 || toNodeNum < 1) {
      setError('Nodes must be positive numbers');
      return;
    }
    
    if (!availableTickets.includes(ticketUsed)) {
      setError(`${currentPlayer.name} doesn&apos;t have any ${TICKET_NAMES[ticketUsed]} tickets left`);
      return;
    }
    
    // Clear any previous errors
    setError('');
    
    // Make the move
    makeMove({
      ticketUsed,
      fromNode: fromNodeNum,
      toNode: toNodeNum
    });
    
    // Reset form
    setFromNode('');
    setToNode('');
    if (availableTickets.length > 0) {
      setTicketUsed(availableTickets[0]);
    }
  };

  return (
    <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800">
      <h3 className="font-bold text-lg mb-3">
        {currentPlayer.name}&apos;s Turn (Round {gameState.round})
      </h3>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="ticketType">
              Ticket Type
            </label>
            <select
              id="ticketType"
              className="w-full p-2 border rounded"
              value={ticketUsed}
              onChange={(e) => setTicketUsed(e.target.value as TicketType)}
              disabled={availableTickets.length === 0}
            >
              {availableTickets.length === 0 ? (
                <option value="">No tickets available</option>
              ) : (
                availableTickets.map((ticket) => (
                  <option key={ticket} value={ticket}>
                    {TICKET_NAMES[ticket]} ({currentPlayer.tickets[ticket]} left)
                  </option>
                ))
              )}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="fromNode">
              From Node
            </label>
            <input
              id="fromNode"
              type="number"
              min="1"
              className="w-full p-2 border rounded"
              value={fromNode}
              onChange={(e) => setFromNode(e.target.value)}
              placeholder="Starting position"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="toNode">
              To Node
            </label>
            <input
              id="toNode"
              type="number"
              min="1"
              className="w-full p-2 border rounded"
              value={toNode}
              onChange={(e) => setToNode(e.target.value)}
              placeholder="Destination position"
            />
          </div>
        </div>
        
        {error && (
          <div className="text-red-500 mb-4 text-sm">{error}</div>
        )}
        
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50"
          disabled={availableTickets.length === 0}
        >
          Make Move
        </button>
      </form>
    </div>
  );
}
