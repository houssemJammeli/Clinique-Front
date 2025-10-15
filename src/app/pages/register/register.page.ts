import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { User } from 'src/app/models/user.model';
import { Auth } from 'src/app/services/auth';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: false
})
export class RegisterPage {
  nom = '';
  prenom = '';
  email = '';
  password = '';
  role : 'Patient' | 'Admin' | 'Medecin' | 'Receptionniste' = 'Patient'; // valeur par défaut

  constructor(
    private authService: Auth,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  async onRegister() {
    const user: User = {
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      password: this.password,
      role: this.role
    };

    try {
      await this.authService.register(user);

      const toast = await this.toastCtrl.create({
        message: 'Inscription réussie ! Veuillez vous connecter.',
        duration: 2000,
        color: 'success'
      });
      toast.present();

      this.router.navigate(['/login']);
    } catch (error: any) {
      const toast = await this.toastCtrl.create({
        message: error.response?.data || 'Erreur lors de l’inscription',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
    }
  }
}
