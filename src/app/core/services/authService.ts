import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// Define request models for type safety
export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  fullName: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    fullName: string;
    email: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  
  // Replace with your actual backend URL
  private readonly API_URL = 'https://strayconnect-api.onrender.com/api/auth'; 

  getUser(): { id: string; fullName: string; email: string } | null {
    const raw = localStorage.getItem('auth_user');
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  login(payload: LoginPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/login`, payload).pipe(
      tap(response => {
        this.saveToken(response.token);
        if (response.user) {
          try { localStorage.setItem('auth_user', JSON.stringify(response.user)); } catch {}
        } else {
          // try to fetch profile if backend didn't return user
          this.fetchProfile().subscribe({ next: user => { try { localStorage.setItem('auth_user', JSON.stringify(user)); } catch {} }, error: () => {} });
        }
      })
    );
  }

  register(payload: RegisterPayload): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.API_URL}/register`, payload).pipe(
      tap(response => {
        this.saveToken(response.token);
        if (response.user) {
          try { localStorage.setItem('auth_user', JSON.stringify(response.user)); } catch {}
        } else {
          this.fetchProfile().subscribe({ next: user => { try { localStorage.setItem('auth_user', JSON.stringify(user)); } catch {} }, error: () => {} });
        }
      })
    );
  }

  // Fetch the current user's profile from the server (expects Bearer token)
  fetchProfile(): Observable<{ id: string; fullName: string; email: string }> {
    return this.http.get<{ id: string; fullName: string; email: string }>(`${this.API_URL}/me`);
  }

  private saveToken(token: string): void {
    localStorage.setItem('auth_token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
  }
}