import { Injectable } from '@angular/core';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: User[] = [
    {
      email: 'admin@gmail.com',
      password: 'Admin@123',
      role: 'ADMIN'
    },
    {
      email: 'employee@gmail.com',
      password: 'Employee@123',
      role: 'EMPLOYEE'
    }
  ];

  login(email: string, password: string): User | null {

    const user = this.users.find(
      u => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('loggedUser', JSON.stringify(user));
      return user;
    }

    return null;
  }

  getUser(): User | null {

    const data = localStorage.getItem('loggedUser');

    return data ? JSON.parse(data) as User : null;
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  hasRole(role: string): boolean {
    return this.getUser()?.role === role;
  }

  logout(): void {
    localStorage.removeItem('loggedUser');
  }
}
