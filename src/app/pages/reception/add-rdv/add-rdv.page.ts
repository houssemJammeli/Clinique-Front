import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { Auth } from 'src/app/services/auth';
import { MedecinService } from 'src/app/services/medecin-service';
import { PatientService } from 'src/app/services/patient-service';
import { Rendezvous } from 'src/app/services/rendezvous';

@Component({
  selector: 'app-add-rdv',
  templateUrl: './add-rdv.page.html',
  styleUrls: ['./add-rdv.page.scss'],
  standalone: false
})
export class AddRdvPage implements OnInit {

  rdvForm!: FormGroup;
  patients: any[] = [];
  medecins: any[] = [];
  receptionnisteId: number | undefined;

  constructor(
    private fb: FormBuilder,
    private rdvService: Rendezvous,
    private patientService: PatientService,
    private medecinService: MedecinService,
    private alertCtrl: AlertController,
    private authService: Auth
  ) { }

  ngOnInit() {
    // 🔹 Récupération du réceptionniste connecté depuis le localStorage
    const storedId = localStorage.getItem('receptionnisteId');
    this.receptionnisteId = storedId ? Number(storedId) : undefined;
    if (!this.receptionnisteId) {
      console.warn('⚠️ Aucun réceptionniste trouvé dans le localStorage');
    } else {
      console.log('✅ Réceptionniste connecté :', this.receptionnisteId);
    }

    // 🔹 Initialisation du formulaire
    this.rdvForm = this.fb.group({
      patientId: ['', Validators.required],
      medecinId: ['', Validators.required],
      dateHeure: ['', Validators.required],
    });

    // 🔹 Charger les patients et médecins
    this.loadData();
  }

  // 🔹 Charger la liste des patients et médecins
  loadData() {
    this.patientService.getAll().subscribe({
      next: (data: any) => {
        this.patients = data.$values || data;
      },
      error: (err) => {
        console.error('Erreur chargement patients :', err);
      }
    });

    this.medecinService.getAll().subscribe({
      next: (data: any) => {
        this.medecins = data.$values || data;
      },
      error: (err) => {
        console.error('Erreur chargement médecins :', err);
      }
    });
  }

  // 🔹 Soumission du formulaire
  async onSubmit() {
    if (this.rdvForm.invalid) {
      const alert = await this.alertCtrl.create({
        header: 'Erreur',
        message: 'Veuillez remplir tous les champs obligatoires.',
        buttons: ['OK'],
      });
      await alert.present();
      return;
    }

    // 🔹 Préparer les données à envoyer à l’API
    const rdvData: any = {
      PatientId: Number(this.rdvForm.value.patientId),
      MedecinId: Number(this.rdvForm.value.medecinId),
      DateHeure: new Date(this.rdvForm.value.dateHeure),
      Statut: 0
    };

    if (this.receptionnisteId != null) {
      rdvData.ReceptionnisteId = this.receptionnisteId;
    }


    console.log('📤 Données envoyées à l’API :', rdvData);

    // 🔹 Appel au service pour créer le RDV
    this.rdvService.create(rdvData).subscribe({
      next: async (res) => {
        console.log('✅ RDV créé :', res);
        const alert = await this.alertCtrl.create({
          header: 'Succès',
          message: 'Rendez-vous ajouté avec succès ✅',
          buttons: ['OK'],
        });
        await alert.present();
        this.rdvForm.reset();
      },
      error: async (err) => {
        console.error('❌ Erreur création RDV :', err);
        const alert = await this.alertCtrl.create({
          header: 'Erreur',
          message: err.error || "Impossible d'ajouter le rendez-vous.",
          buttons: ['OK'],
        });
        await alert.present();
      },
    });
  }

  logout() {
    this.authService.logoutAndRedirect();
  }

}
