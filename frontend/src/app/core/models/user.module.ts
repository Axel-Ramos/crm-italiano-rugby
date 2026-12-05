export type Rol = "MANAGER" | "ENTRENADOR";

export interface User {
    id: number;
    nombre: string;
    apellido: string;
    email: string;
    rol: Rol;
    categoriaId: string | number;
}