export interface Driver {
  id: number;
  name: string;
  x: number;
  y: number;
  available: boolean;
}

export interface Passenger {
  x: number;
  y: number;
}