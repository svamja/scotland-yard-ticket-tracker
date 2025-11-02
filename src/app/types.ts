export type TicketType = 'taxi' | 'bus' | 'underground' | 'black' | 'double';

export type Player = {
  id: number;
  name: string;
  isMrX: boolean;
  tickets: {
    [key in TicketType]: number;
  };
};

export type Move = {
  playerId: number;
  ticketUsed: TicketType;
  fromNode: number;
  toNode: number;
};

export type GameState = {
  players: Player[];
  currentPlayerIndex: number;
  moves: Move[];
  round: number;
};
