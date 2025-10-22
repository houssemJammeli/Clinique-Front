import { Component, OnInit } from '@angular/core';
import { Auth } from 'src/app/services/auth';
import { Rendezvous } from 'src/app/services/rendezvous';

@Component({
  selector: 'app-medecin',
  templateUrl: './medecin.page.html',
  styleUrls: ['./medecin.page.scss'],
  standalone: false
})
export class MedecinPage implements OnInit {

  rdvs: any[] = [];
  medecinId!: number;

  constructor(private rdvService: Rendezvous, private authService: Auth) {}

  ngOnInit() {
    const storedId = localStorage.getItem('userId');
    if (!storedId) {
      console.error('⚠️ Aucun médecin connecté');
      return;
    }
    this.medecinId = Number(storedId);
    this.loadRdv();
  }

  loadRdv() {
    this.rdvService.getByMedecin(this.medecinId).subscribe((data: any) => {
      const rd = Array.isArray(data) ? data : data.$values || [];
        this.rdvs = rd.map((rdv: any) => ({
      ...rdv,
    }));
        console.log('✅ Rendez-vous chargés :', data);
    }
    );
  }

  accepter(rdv: any) {
    this.rdvService.updateStatut(rdv.id, 1).subscribe({
      next: () => {
        rdv.statut = 1;
      },
      error: err => console.error(err)
    });
  }

  refuser(rdv: any) {
    this.rdvService.updateStatut(rdv.id, 2).subscribe({
      next: () => {
        rdv.statut = 2;
      },
      error: err => console.error(err)
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }

  logout(){
    this.authService.logoutAndRedirect();
  }

}
