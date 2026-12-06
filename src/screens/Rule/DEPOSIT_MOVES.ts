const MINUS = '−';

export const DEPOSIT_MOVES = [
  { name: 'Пополнения депозита', sign: '+', side: 'put' },
  { name: 'Снятия с депозита', sign: MINUS, side: 'took' },
] as const;
