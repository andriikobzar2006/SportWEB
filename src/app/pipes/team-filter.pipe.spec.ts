import { TeamFilterPipe } from './team-filter.pipe';

describe('TeamFilterPipe', () => {
  const pipe = new TeamFilterPipe();
  const items = [
    { homeTeam: 'A', awayTeam: 'B', date: '2025-01-01', location: 'X' } as any,
    { homeTeam: 'C', awayTeam: 'D', date: '2025-01-02', location: 'Y' } as any
  ];

  it('filters by team', () => {
    expect(pipe.transform(items, 'a').length).toBe(1);
  });

  it('returns original when no query', () => {
    expect(pipe.transform(items, '').length).toBe(2);
  });
});
