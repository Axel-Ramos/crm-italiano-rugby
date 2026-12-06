import { Component, inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth.service';
import { SummaryCarComponent } from '../../component/summaryCard/summaryCard.component';
import { PlayerDashboardTableComponent } from '../../component/playersDashbboardTable/playersDashboardTable.component';

@Component({
    selector: 'app-dashboard',
    imports: [SummaryCarComponent, PlayerDashboardTableComponent],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
    private readonly authService = inject(AuthService);

    readonly user = this.authService.user;
}