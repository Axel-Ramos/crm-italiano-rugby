import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
    selector: 'app-main-layout',
    imports: [NavbarComponent, SidebarComponent, RouterOutlet],
    templateUrl: './mainLayout.component.html',
    styleUrls: ['./mainLayout.component.css'],
})
export class MainLayoutComponent {}