import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  error = '';

  form = this.fb.group({
    usuario: ['', Validators.required],
    password: ['', Validators.required],
  });

  ingresar(): void {
    this.error = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { usuario, password } = this.form.value;
    const ok = this.auth.login(usuario ?? '', password ?? '');

    if (ok) {
      this.router.navigate(['/admin']);
    } else {
      this.error = 'Credenciales incorrectas (usa admin / 1234)';
    }
  }
}