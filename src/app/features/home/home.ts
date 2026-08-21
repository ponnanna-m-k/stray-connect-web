import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/authService';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  private auth = inject(AuthService);
  private router = inject(Router);

  get isAuthenticated() {
    return this.auth.isAuthenticated();
  }

  get userName() {
    const full = this.auth.getUser()?.fullName || null;
    return full ? full.split(' ')[0] : null;
  }

  gotoLogin() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
