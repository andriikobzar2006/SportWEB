import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { debounceTime, startWith, switchMap, combineLatestWith, map } from 'rxjs';
import { MatchService } from '../../services/match.service';
import { Match } from '../../models/match.model';
import { TeamFilterPipe } from '../../pipes/team-filter.pipe';
import { HighlightTodayDirective } from '../../directives/highlight-today.directive';

@Component({
  standalone: true,
  selector: 'app-match-list',
  templateUrl: './match-list.component.html',
  styleUrls: ['./match-list.component.css'],
  imports: [CommonModule, RouterLink, ReactiveFormsModule, TeamFilterPipe, HighlightTodayDirective]
})
export class MatchListComponent {
  private service = inject(MatchService);
  query = new FormControl('', { nonNullable: true });
  matches$ = this.service.getAll();
  filtered$ = this.matches$.pipe(combineLatestWith(this.query.valueChanges.pipe(startWith(''), debounceTime(150))), map(([items, q]) => ({ items, q })));

  trackById = (_: number, m: Match) => m.id!;
}
