import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { MatchService } from '../../services/match.service';

@Component({
  standalone: true,
  selector: 'app-match-detail',
  templateUrl: './match-detail.component.html',
  imports: [CommonModule, RouterLink]
})
export class MatchDetailComponent {
  private route = inject(ActivatedRoute);
  private service = inject(MatchService);

  match$ = this.route.paramMap.pipe(
    switchMap(params => this.service.getById(Number(params.get('id'))))
  );
}
