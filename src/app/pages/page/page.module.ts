import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';

import { PageRoutingModule } from './page-routing.module';
import { ItemComponent } from './components/item/item.component';

@NgModule({
  declarations: [
    ItemComponent
  ],
  imports: [
    CommonModule,
    MatTabsModule,
    PageRoutingModule
  ]
})
export class PageModule { }