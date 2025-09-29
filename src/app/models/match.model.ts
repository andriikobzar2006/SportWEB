export interface Match {
  id?: number;
  homeTeam: string;
  awayTeam: string;
  date: string; // ISO yyyy-mm-dd
  location: string;
  score?: string;
  description?: string;
  userId?: number;
}
