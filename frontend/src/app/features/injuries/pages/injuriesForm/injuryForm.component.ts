import { Component, inject} from '@angular/core';
import { InjuriesService } from '../../services/injuries.service';
import { Router } from '@angular/router';
import { PlayersService } from '../../../players/services/players.service';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
    selector: 'app-injury-form',
    imports: [ReactiveFormsModule],
    templateUrl: './injuryForm.component.html',
    styleUrls: ['./injuryForm.component.css']
})

export class InjuryFormComponent {
    private readonly injuriesService = inject(InjuriesService)
    private readonly playersService = inject(PlayersService)
    private readonly router = inject(Router)
    private readonly fb = inject(FormBuilder)

    readonly players = this.playersService.players;

    injuryForm = this.fb.nonNullable.group({
        playerId: [0, Validators.required],
        descripcion: ['', Validators.required],
        fechaLesion: [new Date().toLocaleDateString("en-CA"), Validators.required]
    });

    onSubmit(): void {
        if (this.injuryForm.valid) {
            this.injuryForm.markAllAsTouched();
            return;
        }

        this.injuriesService.addInjury(this.injuryForm.getRawValue());
        this.router.navigate(['/injuries']);
    }

    cancelar(): void {
        this.router.navigateByUrl('/injuries');
    }
}