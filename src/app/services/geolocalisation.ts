import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Geolocation } from '@capacitor/geolocation';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class Geolocalisation {
  private locationSource = new BehaviorSubject<string>('Localisation en cours...');
  location$ = this.locationSource.asObservable();

  constructor() {
    this.watchLocation();
  }

  async watchLocation() {
    try {
      if (Capacitor.getPlatform() !== 'web') {
        await Geolocation.requestPermissions();
      }

      Geolocation.watchPosition({}, async (position, err) => {
        if (position) {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          // 🗺️ Reverse geocoding via API OpenStreetMap
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`);
          const data = await response.json();
          
          const ville = data.address.state || 'Inconnue';
          const pays = data.address.country || 'Inconnu';

          this.locationSource.next(`${ville}, ${pays}`);
        }
        if (err) {
          console.error('Erreur géolocalisation :', err);
        }
      });
    } catch (error) {
      console.error('Erreur lors de la récupération de la localisation :', error);
    }
  }
}
