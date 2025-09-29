import { Pipe, PipeTransform } from '@angular/core';
import { Match } from '../models/match.model';

@Pipe({ name: 'teamFilter', standalone: true })
export class TeamFilterPipe implements PipeTransform {
  transform(matches: Match[], query: string): Match[] {
    if (!matches) return [];
    if (!query) return matches;
    const q = query.toLowerCase().trim();
    return matches.filter(m =>
      m.homeTeam.toLowerCase().includes(q) ||
      m.awayTeam.toLowerCase().includes(q) ||
      (m.location?.toLowerCase().includes(q))
    );
  }
}
