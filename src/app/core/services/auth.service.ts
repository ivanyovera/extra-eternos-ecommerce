import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Simulate an admin user for this request
  isAdmin = signal(true);

  toggleAdmin() {
    this.isAdmin.update(val => !val);
  }
}
