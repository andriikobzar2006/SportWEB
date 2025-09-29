import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css']
})
export class SpinnerComponent {
  spinning = false;
  toggle() { this.spinning = !this.spinning; }
}
