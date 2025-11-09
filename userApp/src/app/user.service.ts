import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: any[] = [];
  private loggedInUser: any = null;

  register(user: any) {
    this.users.push(user);
  }

  login(email: string, password: string): boolean {
    const found = this.users.find(u => u.email === email && u.password === password);
    if (found) {
      this.loggedInUser = found;
      return true;
    }
    return false;
  }

  getUser() {
    return this.loggedInUser;
  }
}
