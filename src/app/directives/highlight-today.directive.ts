import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightToday]',
  standalone: true
})
export class HighlightTodayDirective implements OnChanges {
  @Input('appHighlightToday') dateIso?: string;

  constructor(private el: ElementRef, private rd: Renderer2) {}

  ngOnChanges(): void {
    if (!this.dateIso) return;
    const today = new Date();
    const d = new Date(this.dateIso);
    if (d.getFullYear() === today.getFullYear() &&
        d.getMonth() === today.getMonth() &&
        d.getDate() === today.getDate()) {
      this.rd.addClass(this.el.nativeElement, 'highlight-today');
    }
  }
}
