import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    templateUrl: './login.component.html',
    styleUrl: './login.component.css'
})

export class LoginComponent {
    private readonly authService = inject(AuthService);
    private readonly router = inject(Router);
    private readonly fb = inject(FormBuilder);

    readonly error = signal("");

    readonly form = this.fb.nonNullable.group({
        email: ["", [Validators.required, Validators.email]],
        password: ["", [Validators.required, Validators.minLength(6)]]
    });

    onSubmit(): void {
        if (this.form.invalid) {
            this.error.set("Por favor, complete todos los campos correctamente.");
            return;
        }
        const { email, password } = this.form.getRawValue();

        if (this.authService.login(email, password)) {
            this.router.navigate(['/dashboard']);
        } else {
            this.error.set("Email o contraseña incorrectos. Intente nuevamente.");
        }
    }
}    
