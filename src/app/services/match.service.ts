import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Match } from '../models/match.model';

@Injectable({ providedIn: 'root' })
export class MatchService {
  private http = inject(HttpClient);

  getAll(): Observable<Match[]> {
    return this.http.get<Match[]>('/matches');
  }

  getById(id: number): Observable<Match> {
    return this.http.get<Match>(`/matches/${id}`);
  }

  create(match: Match): Observable<Match> {
    return this.http.post<Match>('/matches', match);
  }

  update(match: Match): Observable<Match> {
    return this.http.put<Match>(`/matches/${match.id}`, match);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`/matches/${id}`);
  }
}
