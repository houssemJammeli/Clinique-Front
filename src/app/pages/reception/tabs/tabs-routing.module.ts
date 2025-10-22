import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';
import { AuthGuard } from 'src/app/guards/auth-guard';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'rdv-list',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../rendezvous-list/rendezvous-list.module').then(
            m => m.RendezvousListPageModule
          ),
        data: { role: 'Receptionniste' }

      },
      {
        path: 'add-rdv',
        canActivate: [AuthGuard],
        loadChildren: () =>
          import('../add-rdv/add-rdv.module').then(m => m.AddRdvPageModule),
        data: { role: 'Receptionniste' }
      },
      {
        path: '',
        redirectTo: 'rdv-list',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}