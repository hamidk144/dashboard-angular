import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  currentRoute: string = 'overview';
  isLoggingOut: boolean = false;

  constructor(private router: Router) {}

  ngOnInit() {
    this.updateCurrentRoute();
    this.router.events.subscribe(() => {
      this.updateCurrentRoute();
    });
  }

  private updateCurrentRoute() {
    const url = this.router.url;
    if (url.includes('overview')) this.currentRoute = 'overview';
    else if (url.includes('analytics')) this.currentRoute = 'analytics';
    else if (url.includes('settings')) this.currentRoute = 'settings';
  }

  getPageTitle(): string {
    switch (this.currentRoute) {
      case 'overview': return 'Overview';
      case 'analytics': return 'Analytics';
      case 'settings': return 'Settings';
      default: return 'Dashboard';
    }
  }

  logout() {
    this.isLoggingOut = true; // show loading overlay

    // Simulate async logout delay (e.g., API call or cleanup)
    setTimeout(() => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      this.isLoggingOut = false;
      this.router.navigate(['/login']);
    }, 1800); // ⏳ 1.8 seconds delay
  }
}