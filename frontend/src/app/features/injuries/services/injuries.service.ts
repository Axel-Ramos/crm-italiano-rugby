import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { Injury } from '../models/injury.model';

@Injectable({ providedIn: 'root' })
export class InjuriesService {
    private readonly authService = inject(AuthService);
    private readonly _injuries = signal<Injury[]>([]);

    readonly injuries = computed(() => 
        this._injuries().filter((injury) => injury.categoriaId === this.authService.user()?.categoriaId)
    );

    readonly totalActiveInjuries = computed(() => 
        this.injuries().filter((injury) => injury.estado === 'LESIONADO').length
    );

    estadoLesionado(playerId: number): boolean {
        return this.injuries().some((injury) => injury.playerId === playerId && injury.estado === 'LESIONADO');
    }

    addInjury(injury: Pick<Injury, "playerId" | "descripcion" | "fechaLesion">): void {
        const categoriaId = this.authService.user()?.categoriaId;
        if (!categoriaId) return;

        const id = Math.max(0, ...this._injuries().map(i => i.id)) + 1;
        this._injuries.update((injuries) => [
            ...injuries, 
            {...injury, id, estado: 'LESIONADO', categoriaId }
        ]);
    }

    darDeAlta(injuryId: number): void {
        this._injuries.update((injuries) => 
            injuries.map((injury) => 
                injury.id === injuryId ? { ...injury, estado: 'DISPONIBLE' } : injury
            )
        );
    }
}