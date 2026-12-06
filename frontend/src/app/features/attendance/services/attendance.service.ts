import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Attendance } from '../models/attendance.model';

@Injectable({ providedIn: 'root' })
export class AttendanceService {
    private readonly authService = inject(AuthService);
    private readonly _attendances = signal<Attendance[]>([]);

    readonly attendances = computed(() => 
        this._attendances().filter((attendance) => attendance.categoriaId === this.authService.user()?.categoriaId)
    );

    readonly totalAttendances = computed(() => new Set(this.attendances().map((attendance) => attendance.fecha)).size);

    getAttendanceByDate(fecha: string): Attendance[] {
        return this.attendances().filter((attendance) => attendance.fecha === fecha);
    }

    porcentajeAttendance(playerId: number): number {
        const delJugador = this.attendances().filter((attendance) => attendance.playerId === playerId);
        if (delJugador.length === 0) return 0;
        const asistencias = delJugador.filter((attendance) => attendance.presente).length;
        return Math.round((asistencias / delJugador.length) * 100);
    }

    registerAttendance(fecha: string, asistencias: { playerId: number; presente: boolean }[]): void {
        const categoriaId = this.authService.user()?.categoriaId;
        if (!categoriaId) return;

        let id = Math.max(0, ...this.attendances().map(a => a.id));
        const nuevos: Attendance[] = asistencias.map((entrada) => ({
            id: ++id,
            playerId: entrada.playerId,
            fecha,
            presente: entrada.presente,
            categoriaId
        }));

        this._attendances.update((attendances) => [
            ...attendances.filter((attendance) => !(attendance.fecha === fecha && attendance.categoriaId === categoriaId)),
            ...nuevos
        ]);
    }
}