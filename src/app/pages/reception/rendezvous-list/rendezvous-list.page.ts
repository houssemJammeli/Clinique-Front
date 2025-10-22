import { Component, OnInit } from '@angular/core';
import { RendezVous } from 'src/app/models/rendezvous.model';
import { Auth } from 'src/app/services/auth';
import { Rendezvous } from 'src/app/services/rendezvous';

@Component({
  selector: 'app-rendezvous-list',
  templateUrl: './rendezvous-list.page.html',
  styleUrls: ['./rendezvous-list.page.scss'],
  standalone: false
})
export class RendezvousListPage implements OnInit {
  rendezVousList: any[] = []; // ⚠️ mettre any[] pour pouvoir ajouter patientNom, medecinNom, etc.

  constructor(private rdvService: Rendezvous, private authService: Auth) { }

  ngOnInit() {
    this.loadRdv();
  }

  loadRdv() {
  this.rdvService.getAll().subscribe((data: any) => {
    // ⚡ Si le backend renvoie $values au lieu d'un tableau direct
    
    const rdvs = Array.isArray(data) ? data : data.$values || [];

    // Ajouter les noms directement depuis les objets inclus
    this.rendezVousList = rdvs.map((rdv: any) => ({
      ...rdv,
      /* patientNom: rdv.patient?.nom || 'Patient inconnu',
      receptionnisteNom: rdv.receptionniste?.nom || 'Réceptionniste inconnu',
      medecinNom: rdv.medecin?.nom || 'Médecin non assigné' */
    }));
  }, err => {
    console.error('Erreur lors du chargement des rendez-vous', err);
  });
}

  getPatientNameById(id: number): string {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const patient = patients.find((p: any) => p.id === id);
    return patient ? patient.nom : 'Patient inconnu';
  }

  getReceptionnisteNameById(id: number): string {
    const receptionnistes = JSON.parse(localStorage.getItem('receptionnistes') || '[]');
    const receptionniste = receptionnistes.find((r: any) => r.id === id);
    return receptionniste ? receptionniste.nom : 'Réceptionniste inconnu';
  }

  getMedecinNameById(id: number): string {
    const medecins = JSON.parse(localStorage.getItem('medecins') || '[]');
    const medecin = medecins.find((m: any) => m.id === id);
    return medecin ? medecin.nom : 'Médecin inconnu';
  }

  logout(){
    this.authService.logoutAndRedirect();
  }
}