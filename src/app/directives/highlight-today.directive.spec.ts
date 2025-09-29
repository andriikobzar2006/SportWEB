import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { HighlightTodayDirective } from './highlight-today.directive';

@Component({
  template: `<div [appHighlightToday]="date"></div>`,
  standalone: true,
  imports: [HighlightTodayDirective]
})
class HostComponent {
  date = new Date().toISOString().slice(0,10);
}

describe('HighlightTodayDirective', () => {
  let fixture: ComponentFixture<HostComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostComponent]
    }).compileComponents();
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  });

  it('adds class when date is today', () => {
    const div = fixture.debugElement.query(By.css('div')).nativeElement as HTMLDivElement;
    expect(div.classList.contains('highlight-today')).toBeTrue();
  });
});
