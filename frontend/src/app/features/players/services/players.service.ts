import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Player } from '../models/player.model';

const PLAYERS: Player[] = [
    {
        id: 1,
        nombre: "Juan",
        apellido: "Pérez",
        fechaNacimiento: "1990-01-01",
        posicion: "Hooker",
        categoriaId: "PS"
    }
];

@Injectable({ providedIn: 'root' })
export class PlayersService {
    private readonly authService = inject(AuthService);
    private readonly _players = signal<Player[]>(PLAYERS);

    readonly players = computed(() => 
        this._players().filter((player) => player.categoriaId === this.authService.user()?.categoriaId)
    );

    getPlayerById(id: number): Player | undefined {
        return this._players().find((player) => player.id === id);
    }

    addPlayer(player: Omit<Player, 'id' | 'categoriaId'>): void {
        const categoriaId = this.authService.user()?.categoriaId;
        if (!categoriaId) return;

        const id = Math.max(0, ...this._players().map(p => p.id)) + 1;
        this._players.update((players) => [...players, { ...player, id, categoriaId }]);
    }

    updatePlayer(id: number, player: Omit<Player, 'id' | 'categoriaId'>): void {
        this._players.update((players) => 
            players.map((p) => (p.id === id ? { ...p, ...player } : p)));
    }
}    
