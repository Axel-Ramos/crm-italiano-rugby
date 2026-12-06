import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    {
        path: 'login',
        loadComponent: () => 
            import('./features/auth/pages/login/login.component')
            .then(m => m.LoginComponent),
    },
    {
        path: "",
        canActivate: [authGuard],
        loadComponent: () => 
            import('./core/layout/mainLayout/mainLayout.component')
            .then(m => m.MainLayoutComponent),
        children: [
            {
                path: 'dashboard',
                loadComponent: () => 
                    import('./features/dashboard/pages/dashboard/dashboard.component')
                    .then((m) => m.DashboardComponent),
            },
            {
                path: 'players',
                loadComponent: () => 
                    import('./features/players/pages/playersList/playersList.component')
                    .then((m) => m.PlayersListComponent),
            },
            {
                path: 'players/new',
                canActivate: [roleGuard],
                data: { role: ['MANAGER'] },
                loadComponent: () => 
                    import('./features/players/pages/playerForm/playerForm.component')
                    .then((m) => m.PlayerFormComponent),
            },
            {
                path: 'players/:id/edit',
                canActivate: [roleGuard],
                data: { role: ['MANAGER'] },
                loadComponent: () => 
                    import('./features/players/pages/playerForm/playerForm.component')
                    .then((m) => m.PlayerFormComponent),
            },
            {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
        ],
    },
    {path: '**', redirectTo: 'dashboard'},
];
