import { Component, input } from "@angular/core"

@Component({
    selector: "app-summary-card",
    templateUrl: "./summaryCard.component.html",
    styleUrls: ["./summaryCard.component.css"]
})

export class SummaryCarComponent{
    readonly valor = input.required<string | number>();
    readonly etiqueta = input.required<string>();
}