import { Component, computed, inject, signal } from '@angular/core';
import { InjuriesService } from '../../services/injuries.service';
import { PlayersService } from '../../../players/services/players.service';
import { AuthService } from '../../../../core/services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-injury-list',
    imports: [RouterLink],
    templateUrl: './injuryList.component.html',
    styleUrls: ['./injuryList.component.css']
})

export class InjuryListComponent {
    private readonly injuriesService = inject(InjuriesService);
    private readonly playersService = inject(PlayersService);
    private readonly authService = inject(AuthService);

    readonly isManager = this.authService.isManager;
    readonly totalActiveInjuries = this.injuriesService.totalActiveInjuries;
    readonly soloLesionados = signal(true);

    readonly injuries = computed(() => 
       this.injuriesService
       .injuries()
       .filter((injury) => !this.soloLesionados() ? injury.estado === 'LESIONADO' : true)
    );

    nombreJugador(playerId: number): string {
        const player = this.playersService.getPlayerById(playerId);
        return player ? `${player.nombre} ${player.apellido}` : 'Jugador desconocido';
    }

    darDeAlta(injuryId: number): void {
        this.injuriesService.darDeAlta(injuryId);
    }

    toggleSoloLesionados(): void {
        this.soloLesionados.update((value) => !value);
    }
}
