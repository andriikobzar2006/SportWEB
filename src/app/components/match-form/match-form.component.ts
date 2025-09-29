import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatchService } from '../../services/match.service';
import { NgIf } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-match-form',
  templateUrl: './match-form.component.html',
  imports: [ReactiveFormsModule, NgIf]
})
export class MatchFormComponent {
  private fb = inject(FormBuilder);
  private service = inject(MatchService);
  private router = inject(Router);

  error = '';
  form = this.fb.group({
    homeTeam: ['', [Validators.required, Validators.minLength(2)]],
    awayTeam: ['', [Validators.required, Validators.minLength(2)]],
    date: ['', [Validators.required]],
    location: ['', [Validators.required, Validators.minLength(2)]],
    score: [''],
    description: ['']
  });

  submit() {
    if (this.form.invalid) return;
    this.service.create(this.form.getRawValue() as any).subscribe({
      next: (m) => this.router.navigate(['/matches', m.id]),
      error: e => this.error = e?.error || 'Не вдалося створити матч'
    });
  }
}
