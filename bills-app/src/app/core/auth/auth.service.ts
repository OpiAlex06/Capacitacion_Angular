import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { LoginDto, LoginResponse } from '../../features/auth/models/login-dto';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly tokenKey = 'auth_token';
  private readonly usernameKey = 'auth_username';

  private readonly _token = signal<string | null>(
    localStorage.getItem(this.tokenKey)
  );

  readonly isAuthenticated = computed(() => !!this._token());
  readonly currentUser = signal<string | null>(
    localStorage.getItem(this.usernameKey)
  );

  login(credentials: LoginDto) {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials).pipe(
      tap((response) => {
        localStorage.setItem(this.tokenKey, response.token);
        localStorage.setItem(this.usernameKey, response.username);
        this._token.set(response.token);
        this.currentUser.set(response.username);
      })
    );
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.usernameKey);
    this._token.set(null);
    this.currentUser.set(null);
    // replaceUrl: true borra la entrada actual del historial del browser
    // evita que el usuario vuelva a páginas autenticadas con flecha atrás/adelante
    this.router.navigate(['/login'], { replaceUrl: true });
  }
}
