import { Component } from '@angular/core';
import { Geolocalisation } from './services/geolocalisation';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  location: string = 'Localisation en cours...';
  showFooter = true;

  constructor(private geoService: Geolocalisation, private router: Router) {}

  ngOnInit() {
    this.geoService.location$.subscribe(loc => this.location = loc);

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        const hiddenRoutes = ['/reception/rdv-list', '/reception/add-rdv']; // les pages où on cache le footer
        this.showFooter = !hiddenRoutes.includes(event.urlAfterRedirects);
      });
  }
  }

