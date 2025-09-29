import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { MatchListComponent } from './match-list.component';
import { MatchService } from '../../services/match.service';

describe('MatchListComponent (integration)', () => {
  let fixture: ComponentFixture<MatchListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchListComponent],
      providers: [
        {
          provide: MatchService,
          useValue: {
            getAll: () => of([
              { id: 1, homeTeam: 'Alpha', awayTeam: 'Beta', date: '2025-01-01', location: 'Kyiv' },
              { id: 2, homeTeam: 'Gamma', awayTeam: 'Delta', date: '2025-01-02', location: 'Lviv' }
            ])
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MatchListComponent);
    fixture.detectChanges();
  });

  it('filters list when query changes', async () => {
    const comp = fixture.componentInstance;
    comp.query.setValue('alpha');
    fixture.detectChanges();
    const list = await comp.filtered$.toPromise();
    expect(list?.items?.length).toBe(2);
  });
});
