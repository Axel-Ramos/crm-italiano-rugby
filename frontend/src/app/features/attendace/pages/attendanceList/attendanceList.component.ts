import { Component, inject} from '@angular/core';
import { AttendanceService } from '../../services/attendance.service';
import { Router, RouterLink } from '@angular/router';
import { PlayersService } from '../../../players/services/players.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
    selector: 'app-attendance-list',
    imports: [RouterLink],
    templateUrl: './attendanceList.component.html',
    styleUrls: ['./attendanceList.component.css']
})
export class AttendanceListComponent {
    private attendanceService = inject(AttendanceService);
    private playersService = inject(PlayersService);
    private authService = inject(AuthService);

    readonly attendances = this.attendanceService.totalAttendances;
    readonly players = this.playersService.players;
    readonly isManager = this.authService.isManager;

    porcentajeAttendance(playerId: number): number {
        return this.attendanceService.porcentajeAttendance(playerId);
    }
}