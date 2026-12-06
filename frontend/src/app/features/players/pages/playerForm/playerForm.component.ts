import { Component, inject } from '@angular/core';
import { PlayersService } from '../../services/players.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-player-form',
    imports: [ReactiveFormsModule],
    templateUrl: './playerForm.component.html',
    styleUrls: ['./playerForm.component.css']
})
export class PlayerFormComponent {
    private readonly playersService = inject(PlayersService);
    private readonly fb = inject(FormBuilder);
    private readonly activatedRoute = inject(ActivatedRoute);
    private readonly router = inject(Router);

    private readonly id = Number(this.activatedRoute.snapshot.paramMap.get('id')) || null;
    readonly esEdicion = this.id !== null;

    readonly posiciones = ["Pilar", "Hooker", "Segunda Línea", "Tercera Línea", "Medio Scrum", "Apertura", "Centro", "Wing", "Fullback"];

    readonly playerForm = this.fb.nonNullable.group({
        nombre: ['', Validators.required],
        apellido: ['', Validators.required],
        fechaNacimiento: ['', Validators.required],
        posicion: ['', Validators.required]
    });

    cosntructor() {
        if (this.id !== null) {
            const player = this.playersService.getPlayerById(this.id);
            if (!player) {
                this.router.navigate(['/players']);
                return;
            }
            this.playerForm.patchValue(player);
        }
    }
    
    onSubmit() {
        if (this.playerForm.invalid) {
            this.playerForm.markAllAsTouched();
            return;
        }

        const playerData = this.playerForm.getRawValue();
        if (this.id !== null) {
            this.playersService.updatePlayer(this.id, playerData);
        } else {
            this.playersService.addPlayer(playerData);
        }
        this.router.navigate(['/players']);
    }

    cancelar(): void {
        this.router.navigateByUrl('/players');
    }

}