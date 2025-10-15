import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth-guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  },
  {
    path: 'login',
    loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./pages/register/register.module').then( m => m.RegisterPageModule)
  },
  {
    path: 'home',
    loadChildren: () => import('./pages/home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'reception',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/reception/reception.module').then( m => m.ReceptionPageModule),
    data: { role: 'Receptionniste' }
  },
  {
    path: 'reception/rdv-list',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/reception/rendezvous-list/rendezvous-list.module').then( m => m.RendezvousListPageModule),
    data: { role: 'Receptionniste' }
  },
  {
    path: 'reception/add-rdv',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/reception/add-rdv/add-rdv.module').then( m => m.AddRdvPageModule),
    data: { role: 'Receptionniste' }
  },
  {
    path: 'medecin',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/medecin/medecin.module').then( m => m.MedecinPageModule),
    data: { role: 'Medecin' }
  },
  {
    path: 'patient',
    canActivate: [AuthGuard],
    loadChildren: () => import('./pages/patient/patient.module').then( m => m.PatientPageModule),
    data: { role: 'Patient' }
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
