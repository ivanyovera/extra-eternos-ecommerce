import { Injectable, signal, computed } from '@angular/core';

export type UserRole = 'guest' | 'client' | 'admin';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userRole = signal<UserRole>('guest');
  isAdmin = computed(() => this.userRole() === 'admin');
  isClient = computed(() => this.userRole() === 'client');
  isGuest = computed(() => this.userRole() === 'guest');

  setUserRole(role: UserRole) {
    this.userRole.set(role);
  }

  logout() {
    this.userRole.set('guest');
  }

  // Helper to rotate through roles for testing
  cycleRole() {
    const roles: UserRole[] = ['guest', 'client', 'admin'];
    const currentIndex = roles.indexOf(this.userRole());
    const nextIndex = (currentIndex + 1) % roles.length;
    this.userRole.set(roles[nextIndex]);
  }
}
