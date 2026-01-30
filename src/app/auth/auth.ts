import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  // user state (signal)
  user = signal<null | { token: string; role: string }>(null);

  constructor(private http: HttpClient) { }

  login(email: string, password: string) {
    return this.http.post<any>('https://api.example.com/login', {
      email,
      password
    });
  }

  setUser(data: any) {
    this.user.set({
      token: data.token,
      role: data.role
    });

    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
  }

  saveUser(res: any) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('role', res.role);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    console.log("Token in localStorage:", token);

    // ✅ check if token exists AND is valid string
    return token !== null && token !== 'undefined' && token !== 'null' && token.trim() !== '';
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserRole(): string | null {
    const token = this.getToken();
    console.log(token)
    // if (!token) return null;

    // const decoded: any = jwtDecode(token);
    return 'ADMIN'; // ADMIN, CASHIER, MANAGER
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  logout() {
    this.user.set(null);
    localStorage.clear();
  }
  
}
