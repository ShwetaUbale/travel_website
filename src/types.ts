export type Region = 'india' | 'abroad';

export interface Destination {
  id: string;
  name: string;
  place: string;
  region: Region;
  code: string; // 3-letter airport-style code for the boarding pass
  tagline: string;
  description: string;
  image: string;
  gallery: string[];
  pricePerPerson: number; // INR
  nights: number;
  rating: number;
  bestTime: string;
  highlights: string[];
  accent: string;
}

export interface Spot {
  icon: string;
  name: string;
  note: string;
}

export interface Film {
  title: string;
  year: number;
  note: string;
}

export interface DayPlan {
  title: string;
  detail: string;
}

export interface TripDetails {
  sights: Spot[];
  food: Spot[];
  films: Film[];
  itinerary: DayPlan[];
  gettingThere: string;
  tip: string;
}

export type TravelClass = 'Explorer' | 'Comfort' | 'Luxe';

export interface Booking {
  id: string;
  destinationId: string;
  name: string;
  email: string;
  from: string;
  date: string;
  travellers: number;
  travelClass: TravelClass;
  total: number;
  createdAt: string;
}
