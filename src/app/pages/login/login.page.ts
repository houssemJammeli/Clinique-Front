import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Auth } from 'src/app/services/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  email = '';
  password = '';

  constructor(
    private authService: Auth,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  async onLogin() {
    try {
      const data = await this.authService.login(this.email, this.password);

      // ✅ Stockage des infos utilisateur
      localStorage.setItem('userId', String(data.id));
      localStorage.setItem('role', data.role);
      localStorage.setItem('prenom', data.prenom);
      localStorage.setItem('nom', data.nom);
      
      // Pour simplifier la récupération future :
      if (data.role === 'Receptionniste') {
        localStorage.setItem('receptionnisteId', String(data.id));
      }

      // ✅ Redirection selon le rôle
      if (data.role === 'Receptionniste') {
        this.router.navigate(['/reception/rdv-list']);
      } else if (data.role === 'Medecin') {
        this.router.navigate(['/medecin']);
      } else if (data.role === 'Patient') {
        this.router.navigate(['/patient']);
      } else {
        this.router.navigate(['/home']);
      }

      // ✅ Message de bienvenue
      const toast = await this.toastCtrl.create({
        message: `Bienvenue ${data.prenom} ${data.nom}`,
        duration: 2000,
        color: 'success'
      });
      toast.present();

    } catch (err: any) {
      console.error('Erreur de connexion :', err);
      const toast = await this.toastCtrl.create({
        message: err.error || 'Erreur de connexion',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
    }
  }
}