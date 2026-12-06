export type InjuriesStatus = 'DISPONIBLE' | 'LESIONADO';

export interface Injury {
    id: number;
    playerId: number;
    descripcion: string;
    fechaLesion: string;
    estado: InjuriesStatus;
    categoriaId: string;
}