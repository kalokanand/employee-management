import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  readonly loggedIn = signal(false);

  login(): void {
    this.loggedIn.set(true);
  }
}
