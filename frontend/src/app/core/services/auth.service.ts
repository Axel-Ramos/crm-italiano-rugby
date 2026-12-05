import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/user.module';

//Usuarios de prueba
const USUARIOS: User[] = [
    {
        id: 1,
        nombre: "axel",
        apellido: "ramos",
        email: "axelramos@gmail.com",
        rol: "MANAGER",
        categoriaId: "PS"
    },
    {
        id: 2,
        nombre: "Jane",
        apellido: "Smith",
        email: "jane.smith@example.com",
        rol: "ENTRENADOR",
        categoriaId: "PS"
    }
];
const PASSWORD_DEMO = "123456";
const STORAGE_KEY = "crm-user";

@Injectable({ providedIn: 'root'})
export class AuthService {
    private readonly _user = signal<User | null>(this.leerSesion());

    readonly user = this._user.asReadonly();
    readonly isLoggedIn = computed(() => this._user() !== null);
    readonly isManager = computed(() => this._user()?.rol === "MANAGER");

    login(email: string, password: string): boolean {
        const user = USUARIOS.find(u => u.email === email);
        if (!user || password !== PASSWORD_DEMO) return false;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
        this._user.set(user);
        return true;
    }

    logout(): void {
        localStorage.removeItem(STORAGE_KEY);
        this._user.set(null);
    }

    private leerSesion(): User | null {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) as User : null;
    }
}

