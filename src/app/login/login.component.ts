import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  _http = inject(HttpClient);
  username = signal('admin');
  password = signal('admin123456Aa#');
  errorMessage = signal('');

  constructor(private router: Router) {}

  onSubmit() {
    const apiUrl = environment.baseApiUrl + 'Auth/login';
    if (this.username() && this.password()) {
      this._http
        .post<any>(apiUrl, {
          username: this.username(),
          password: this.password(),
        })
        .subscribe({
          next: (response) => {
            console.log('Giriş başarılı:', response);
            localStorage.setItem('access_token', response.access_token);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('username', this.username());
            this.router.navigate(['/question3']);
          },
          error: (error) => {
            this.errorMessage.set('Kullanıcı adı veya şifre hatalı!');
          },
        });
    } else {
      this.errorMessage.set('Lütfen tüm alanları doldurun!');
    }
  }

  updateUsername(value: string) {
    this.username.set(value);
  }

  updatePassword(value: string) {
    this.password.set(value);
  }
}
