import { Component, inject,computed } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { SummaryCardComponent } from '../../components/summaryCard/summaryCard.component';
import { PlayerDashboardTableComponent } from '../../components/playersDashboardTable/playersDashboardTable.component';
import { PlayersService } from '../../../players/services/players.service';
import { AttendanceService } from '../../../attendance/services/attendance.service';
import { InjuriesService } from '../../../injuries/services/injuries.service';

@Component({
    selector: 'app-dashboard',
    imports: [SummaryCardComponent, PlayerDashboardTableComponent],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
    private readonly authService = inject(AuthService);
    private readonly playersService = inject(PlayersService);
    private readonly attendanceService = inject(AttendanceService);
    private readonly injuriesService = inject(InjuriesService);    

    readonly user = this.authService.user;
    readonly entrenamientos = this.attendanceService.totalAttendances;

    readonly filas = computed(() =>
        this.playersService.players().map((player) =>({
                id: player.id,
                nombre: `${player.apellido}, ${player.nombre}`,
                posicion: player.posicion,
                asistencia: this.attendanceService.porcentajeAttendance(player.id),
                lesionado: this.injuriesService.estadoLesionado(player.id)
            }))
    );

    readonly totalJugadores = computed(() => this.filas().length);
    readonly lesionados = computed(() => this.filas().filter((f) => f.lesionado).length);
    readonly disponibles = computed(() => this.totalJugadores() - this.lesionados());

    readonly promedioAsistencia = computed(() =>{
        const filas = this.filas();
        if (filas.length === 0) return 0;
        const suma = filas.reduce((total,f) => total + f.asistencia, 0);
        return Math.round(suma / filas.length);
    });
}