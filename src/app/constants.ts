import { TicketType } from './types';

// Initial ticket allocation for Mr. X
export const MR_X_INITIAL_TICKETS: Record<TicketType, number> = {
  taxi: 4,
  bus: 3,
  underground: 3,
  black: 5,
  double: 2
};

// Initial ticket allocation for detectives
export const DETECTIVE_INITIAL_TICKETS: Record<TicketType, number> = {
  taxi: 10,
  bus: 8,
  underground: 4,
  black: 0,
  double: 0
};

// Player names
export const PLAYER_NAMES = [
  'Mr. X',
  'Detective 1',
  'Detective 2',
  'Detective 3',
  'Detective 4',
  'Detective 5'
];

// Ticket colors for UI
export const TICKET_COLORS: Record<TicketType, string> = {
  taxi: 'bg-yellow-500',
  bus: 'bg-blue-500',
  underground: 'bg-red-500',
  black: 'bg-black',
  double: 'bg-purple-500'
};

// Ticket display names
export const TICKET_NAMES: Record<TicketType, string> = {
  taxi: 'Taxi',
  bus: 'Bus',
  underground: 'Underground',
  black: 'Black',
  double: 'Double'
};
