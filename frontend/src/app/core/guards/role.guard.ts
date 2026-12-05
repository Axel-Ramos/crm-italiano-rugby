import {Inject} from '@angular/core';
import {CanActivateFn, Router} from '@angular/router';
import {AuthService} from '../services/auth.service';
import {Rol} from '../models/user.module';

export const roleGuard: CanActivateFn = (route) => {
    const authService = Inject(AuthService);
    const router = Inject(Router);

    const user = authService.user();
    const requiredRole = (route.data['role'] ?? []) as Rol;

    return user && requiredRole.includes(user.rol) 
    ? true 
    : router.parseUrl('/dashboard');
};