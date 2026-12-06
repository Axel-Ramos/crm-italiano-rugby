import {Component, signal, inject} from '@angular/core';
import { AttendanceService } from '../../services/attendance.service';
import { Router } from '@angular/router';
import { PlayersService } from '../../../players/services/players.service';

@Component({
    selector: 'app-attendance-register',
    templateUrl: './attendanceRegister.component.html',
    styleUrls: ['./attendanceRegister.component.css']
})
export class AttendanceRegisterComponent {
    private readonly attendanceService = inject(AttendanceService);
    private readonly playersService = inject(PlayersService);
    private readonly router = inject(Router);

    readonly fecha = signal(new Date().toLocaleDateString("en-CA"));
    readonly players = this.playersService.players;
    readonly presentes = signal<number[]>([]);

    constructor() {
        this.cargarFecha(this.fecha());
    }

    cambiarFecha(fecha: string): void {
        this.fecha.set(fecha);
        this.cargarFecha(fecha);
    }

    estaPresente(playerId: number): boolean {
        return this.presentes().includes(playerId);
    }

    togglePresencia(playerId: number): void {
        this.presentes.update((lista) =>
        lista.includes(playerId) ? lista.filter((id) => id !== playerId) : [...lista, playerId]
        );
    }

    guardarAsistencias(): void {
        if (!this.fecha()) return;

        this.attendanceService.registerAttendance(
            this.fecha(), 
            this.players().map((player) => ({ playerId: player.id, presente: this.estaPresente(player.id)})),
        );
        this.router.navigate(['/attendance']);
    }

    private cargarFecha(fecha: string): void {
        const asistenciasPrevia = this.attendanceService.getAttendanceByDate(fecha);
        this.presentes.set(asistenciasPrevia.filter(a => a.presente).map(a => a.playerId));
    }
}   
