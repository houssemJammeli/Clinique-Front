import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { RendezvousListPage } from './rendezvous-list.page';

const routes: Routes = [
  {
    path: '',
    component: RendezvousListPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RendezvousListPageRoutingModule {}
