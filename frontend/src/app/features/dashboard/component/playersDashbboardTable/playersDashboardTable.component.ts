import { Component, input} from "@angular/core";
import { readonly } from "@angular/forms/signals";

export interface PlayerDashboardRow{
    id: number;
    nombre: string;
    posicion: string;
    asistencia: number;
    lesionado: boolean;
}

@Component({
    selector: "app-player-dashboard-table",
    templateUrl: "./playersDashboardTable.component.html",
    styleUrls: ["./playersDashboardTable.component.css"]
})

export class PlayerDashboardTableComponent{
    readonly filas = input.required<PlayerDashboardRow[]>()
}