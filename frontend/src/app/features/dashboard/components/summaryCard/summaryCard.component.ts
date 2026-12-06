import { Component, input } from "@angular/core"

@Component({
    selector: "app-summary-card",
    templateUrl: "./summaryCard.component.html",
    styleUrls: ["./summaryCard.component.css"]
})

export class SummaryCardComponent{
    readonly valor = input.required<string | number>();
    readonly etiqueta = input.required<string>();
}