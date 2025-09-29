import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AsyncPipe, NgIf } from '@angular/common';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AsyncPipe, NgIf]
})
export class AppComponent {
  private auth = inject(AuthService);
  user$ = this.auth.user$;
 year = new Date().getFullYear();
  logout() { this.auth.logout(); }
 
}
