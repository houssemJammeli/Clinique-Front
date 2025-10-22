import { Injectable } from '@angular/core';
import { User } from '../models/user.model';
import axios from 'axios';
import * as jwt_decode from 'jwt-decode';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private baseUrl = 'https://localhost:7012/api/Auth'; // 👉 adapte le port selon ton API

  constructor(private router: Router) { }

  async login(email: string, password: string) {
    const response = await axios.post(`${this.baseUrl}/login`, { email, password });
    const data = response.data;

    localStorage.setItem('token', data.token);
    localStorage.setItem('role', data.role);
    localStorage.setItem('user', JSON.stringify(data));

    return data;
  }

  async register(user: User) {
    const response = await axios.post(`${this.baseUrl}/register`, user);
    return response.data;
  }

  logoutAndRedirect() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  getUser() {
  const data = localStorage.getItem('user');
  return data ? JSON.parse(data) : null;
}


}
