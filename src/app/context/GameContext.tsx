'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { GameState, Player, Move } from '../types';
import { MR_X_INITIAL_TICKETS, DETECTIVE_INITIAL_TICKETS, PLAYER_NAMES } from '../constants';

// Initialize players with their tickets
const initializePlayers = (): Player[] => {
  return PLAYER_NAMES.map((name, index) => {
    const isMrX = index === 0;
    return {
      id: index,
      name,
      isMrX,
      tickets: { ...isMrX ? MR_X_INITIAL_TICKETS : DETECTIVE_INITIAL_TICKETS }
    };
  });
};

// Initial game state
const initialGameState: GameState = {
  players: initializePlayers(),
  currentPlayerIndex: 0,
  moves: [],
  round: 1
};

// Create context
type GameContextType = {
  gameState: GameState;
  resetGame: () => void;
  makeMove: (move: Omit<Move, 'playerId'>) => void;
};

const GameContext = createContext<GameContextType | undefined>(undefined);

// Context provider component
export function GameProvider({ children }: { children: ReactNode }) {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  // Reset game to initial state
  const resetGame = () => {
    setGameState(initialGameState);
  };

  // Make a move and update game state
  const makeMove = (moveDetails: Omit<Move, 'playerId'>) => {
    const currentPlayer = gameState.players[gameState.currentPlayerIndex];
    
    // Create the full move object
    const move: Move = {
      ...moveDetails,
      playerId: currentPlayer.id
    };

    // Update the current player's tickets
    const updatedPlayers = gameState.players.map(player => {
      if (player.id === currentPlayer.id) {
        // Decrease the used ticket count
        const updatedTickets = { ...player.tickets };
        updatedTickets[moveDetails.ticketUsed] = Math.max(0, updatedTickets[moveDetails.ticketUsed] - 1);
        
        return { ...player, tickets: updatedTickets };
      }
      
      // If Mr. X used a ticket, add it to the detectives' pool
      if (currentPlayer.isMrX && !player.isMrX && moveDetails.ticketUsed !== 'black' && moveDetails.ticketUsed !== 'double') {
        const updatedTickets = { ...player.tickets };
        updatedTickets[moveDetails.ticketUsed] += 1;
        
        return { ...player, tickets: updatedTickets };
      }
      
      return player;
    });

    // Calculate next player index (round-robin)
    const nextPlayerIndex = (gameState.currentPlayerIndex + 1) % gameState.players.length;
    
    // Update round if we've gone through all players
    const newRound = nextPlayerIndex === 0 ? gameState.round + 1 : gameState.round;

    // Update game state
    setGameState({
      players: updatedPlayers,
      currentPlayerIndex: nextPlayerIndex,
      moves: [...gameState.moves, move],
      round: newRound
    });
  };

  // Context value
  const value = {
    gameState,
    resetGame,
    makeMove
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// Custom hook to use the game context
export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
