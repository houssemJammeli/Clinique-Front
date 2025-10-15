import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RendezvousListPageRoutingModule } from './rendezvous-list-routing.module';

import { RendezvousListPage } from './rendezvous-list.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RendezvousListPageRoutingModule
  ],
  declarations: [RendezvousListPage]
})
export class RendezvousListPageModule {}
