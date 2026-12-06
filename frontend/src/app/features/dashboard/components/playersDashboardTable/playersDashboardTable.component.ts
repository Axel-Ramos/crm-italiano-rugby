import { Component, input} from "@angular/core";

export interface PlayerDashboardRow{
    id: number;
    nombre: string;
    posicion: string;
    asistencia: number;
    lesionado: boolean;
}

@Component({
    selector: "app-players-dashboard-table",
    templateUrl: "./playersDashboardTable.component.html",
    styleUrls: ["./playersDashboardTable.component.css"]
})

export class PlayerDashboardTableComponent{
    readonly filas = input.required<PlayerDashboardRow[]>()
}