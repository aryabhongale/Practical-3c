import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  email = '';
  password = '';

  constructor(private userService: UserService, private router: Router) {}

  onLogin() {
    if (this.userService.login(this.email, this.password)) {
      alert('Login Successful!');
      this.router.navigate(['/profile']);
    } else {
      alert('Invalid credentials!');
    }
  }
}
