import { Component, computed, inject, signal } from '@angular/core';
import { PlayersService } from '../../services/players.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
    selector: 'app-players-list',
    imports: [RouterLink],
    templateUrl: './playersList.component.html',
    styleUrls: ['./playersList.component.css']
})
export class PlayersListComponent {
    private readonly playersService = inject(PlayersService);
    private readonly authService = inject(AuthService);

    readonly isManager = this.authService.isManager;
    readonly busqueda = signal('');

    readonly players = computed(() => {
        const texto = this.busqueda().trim().toLowerCase();
        return this.playersService
        .players()
        .filter(player => {`${player.nombre} ${player.apellido}`.toLowerCase().includes(texto) });
    });
}  