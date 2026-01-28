import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private user = {
    email: 'manisha@gmail.com',
    password: 'Manisha123',
    token: 'fake-jwt-token-12345'
  };

  // 🔑 reactive login state
  private loggedIn$ = new BehaviorSubject<boolean>(this.isLoggedIn());
  isLoggedIn$ = this.loggedIn$.asObservable();

  constructor() {}

  // local storage
  private hasLocalStorage(): boolean {
    return typeof window !== 'undefined' && typeof localStorage !== 'undefined';
  }

  // login method
  login(email: string, password: string): boolean {
    if (email === this.user.email && password === this.user.password) {
      if (this.hasLocalStorage()) {
        localStorage.setItem('authToken', this.user.token);
        this.loggedIn$.next(true); // ✅ update reactive state
      }
      return true;
    }
    return false;
  }

  // check if user logged in
  isLoggedIn(): boolean {
    return this.hasLocalStorage() && !!localStorage.getItem('authToken');
  }

  // get token
  getToken(): string | null {
    return this.hasLocalStorage() ? localStorage.getItem('authToken') : null;
  }

  // logout
  logout(): void {
    if (this.hasLocalStorage()) {
      localStorage.removeItem('authToken');
      this.loggedIn$.next(false); // ✅ update reactive state
    }
  }
}
