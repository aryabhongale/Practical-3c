import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';

  constructor(private userService: UserService, private router: Router) {}

  onRegister() {
    this.userService.register({ name: this.name, email: this.email, password: this.password });
    alert('Registration Successful!');
    this.router.navigate(['/login']);
  }
}
