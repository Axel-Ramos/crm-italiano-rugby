import {Component} from '@angular/core';
import { RouterLinkActive, RouterLink } from '@angular/router';

@Component({
    selector: 'app-sidebar',
    imports: [RouterLinkActive, RouterLink],
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.css'],
})

export class SidebarComponent {}