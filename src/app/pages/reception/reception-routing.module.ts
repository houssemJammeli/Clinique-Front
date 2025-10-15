import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ReceptionPage } from './reception.page';

const routes: Routes = [
  {
    path: '',
    component: ReceptionPage
  },  {
    path: 'rendezvous-list',
    loadChildren: () => import('./rendezvous-list/rendezvous-list.module').then( m => m.RendezvousListPageModule)
  },
  {
    path: 'add-rdv',
    loadChildren: () => import('./add-rdv/add-rdv.module').then( m => m.AddRdvPageModule)
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReceptionPageRoutingModule {}
