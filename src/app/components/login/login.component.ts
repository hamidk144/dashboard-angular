import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

onSubmit() {
  if (this.loginForm.valid) {
    this.isLoading = true;
    const { username, password } = this.loginForm.value;

    const payload = {
      username: username.trim(),
      password: password.trim(),
    };

    this.http
      .post('https://dummyjson.com/auth/login', payload, {
        headers: { 'Content-Type': 'application/json' },
      })
      .subscribe({
        next: (res: any) => {
          this.isLoading = false;
          localStorage.setItem('authToken', res.token);
          localStorage.setItem('user', JSON.stringify(res));
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Login error:', err);
          alert(
            err.error?.message ||
              'Login failed. Please check your credentials and try again.'
          );
        },
      });
  } else {
    Object.keys(this.loginForm.controls).forEach((key) => {
      this.loginForm.get(key)?.markAsTouched();
    });
  }
}

  navigateToSignup() {
    this.router.navigate(['/signup']);
  }

  goBack() {
    window.history.back();
  }
}