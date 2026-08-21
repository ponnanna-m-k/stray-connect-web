import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/authService'
@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './auth.html',
  styleUrl: './auth.css'
})
export class AuthComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLogin = true;
  isLoading = false;
  errorMessage = '';

  formData = {
    fullName: '',
    email: '',
    password: ''
  };

  toggleMode() {
    this.isLogin = !this.isLogin;
    this.errorMessage = '';
    this.formData = { fullName: '', email: '', password: '' };
  }

  onSubmit() {
    if (!this.formData.email || !this.formData.password) {
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    if (this.isLogin) {
      // 🟢 Login API Request
      this.authService.login({
        email: this.formData.email,
        password: this.formData.password
      }).subscribe({
        next: (res) => {
          this.isLoading = false;
          // Redirect to home after successful login
          this.router.navigate(['/home']); 
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Invalid email or password.';
        }
      });
    } else {
      // 🟢 Register API Request
      this.authService.register(this.formData).subscribe({
        next: (res) => {
          this.isLoading = false;
          this.router.navigate(['/home']);
        },
        error: (err) => {
          this.isLoading = false;
          this.errorMessage = err.error?.message || 'Registration failed. Try again.';
        }
      });
    }
  }
}