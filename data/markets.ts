// The days the stall is at a market. EXAMPLES until the shop confirms them.
export type Market = {
  /** The date itself, year-month-day */
  id: string;
  kind: 'saturday' | 'sunday' | 'fair';
  opens: string;
  closes: string;
  /** null = the shop has not given the place yet */
  place: string | null;
  /** Last day to order */
  orderBy: string;
  full?: boolean;
};

export const MARKETS: Market[] = [
  { id: '2027-01-16', kind: 'saturday', opens: '9:00', closes: '13:00', place: null, orderBy: '2027-01-14' },
  { id: '2027-01-17', kind: 'sunday', opens: '9:00', closes: '13:00', place: null, orderBy: '2027-01-15' },
  { id: '2027-01-23', kind: 'saturday', opens: '9:00', closes: '13:00', place: null, orderBy: '2027-01-21', full: true },
  { id: '2027-01-24', kind: 'fair', opens: '10:00', closes: '18:00', place: null, orderBy: '2027-01-22' },
];
