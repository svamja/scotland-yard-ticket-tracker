'use client';

import { Player, TicketType } from '../types';
import { TICKET_COLORS, TICKET_NAMES } from '../constants';

type PlayerTicketsProps = {
  player: Player;
  isCurrentPlayer: boolean;
};

export default function PlayerTickets({ player, isCurrentPlayer }: PlayerTicketsProps) {
  const ticketTypes: TicketType[] = ['taxi', 'bus', 'underground', 'black', 'double'];
  
  return (
    <div className={`border rounded-lg p-4 ${isCurrentPlayer ? 'border-green-500 border-2' : 'border-gray-300'}`}>
      <div className="flex justify-between items-center mb-3">
        <h3 className={`font-bold text-lg ${player.isMrX ? 'text-red-600' : 'text-blue-600'}`}>
          {player.name}
        </h3>
        {isCurrentPlayer && (
          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            Current Turn
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {ticketTypes.map((ticketType) => (
          // Only show tickets that the player has or had initially
          (player.tickets[ticketType] > 0 || 
           (player.isMrX && ['black', 'double'].includes(ticketType)) || 
           (!player.isMrX && !['black', 'double'].includes(ticketType))) && (
            <div key={ticketType} className="flex items-center">
              <div className={`w-4 h-4 rounded-full mr-2 ${TICKET_COLORS[ticketType]}`}></div>
              <span className="text-sm">{TICKET_NAMES[ticketType]}:</span>
              <span className="ml-auto font-mono font-bold">{player.tickets[ticketType]}</span>
            </div>
          )
        ))}
      </div>
    </div>
  );
}
