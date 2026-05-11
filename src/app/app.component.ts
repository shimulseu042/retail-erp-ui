import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.scss'
})
export class AppComponent {
    title = 'Retail ERP';
    sidebarOpen = true;

    navItems = [
        { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
        { path: '/products', label: 'Products', icon: 'products' },
        { path: '/sales', label: 'POS / Sales', icon: 'sales' },
        { path: '/sync', label: 'Sync', icon: 'sync' }
    ];

    toggleSidebar() {
        this.sidebarOpen = !this.sidebarOpen;
    }
}