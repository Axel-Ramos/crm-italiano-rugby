import {inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {Rol} from '../models/user.model';

export const roleGuard: CanActivateFn = (route) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const user = authService.user();
    const requiredRole = (route.data['role'] ?? []) as Rol[];

    return user && requiredRole.includes(user.rol) 
    ? true 
    : router.parseUrl('/dashboard');
};