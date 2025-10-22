import { Component, OnInit } from '@angular/core';
import { Auth } from 'src/app/services/auth';
import { Rendezvous } from 'src/app/services/rendezvous';

@Component({
  selector: 'app-patient',
  templateUrl: './patient.page.html',
  styleUrls: ['./patient.page.scss'],
  standalone: false
})
export class PatientPage implements OnInit {

  rdvs: any[] = [];
  patientId!: number;

  constructor(private rdvService: Rendezvous, private authService: Auth) {}

  ngOnInit() {
    // 🔹 Récupération de l'id du patient depuis le localStorage
    const storedId = localStorage.getItem('userId'); 
    if (!storedId) {
      console.error('⚠️ Aucun patient connecté');
      return;
    }
    this.patientId = Number(storedId);
    this.loadRdv();
  }

  loadRdv() {
    this.rdvService.getByPatient(this.patientId).subscribe((data: any) => {
        const rd = Array.isArray(data) ? data : data.$values || [];
        this.rdvs = rd.map((rdv: any) => ({
      ...rdv,
    }));
        console.log('✅ Rendez-vous chargés :', data);
    }
    );
  }

  // Optionnel : fonction pour formater la date
  formatDate(dateStr: string): string {
    const d = new Date(dateStr);
    return d.toLocaleString();
  }

  logout(){
    this.authService.logoutAndRedirect();
  }

}
