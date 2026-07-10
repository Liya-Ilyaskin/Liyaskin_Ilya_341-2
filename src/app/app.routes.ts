import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AboutComponent } from './pages/about/about.component';
import { ItemComponent } from './pages/item/item.component';
import { ItemDetailsComponent } from './pages/item-details/item-details.component';
import { ItemListComponent } from './pages/item-list/item-list.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'about', component: AboutComponent },
  { 
    path: 'item', 
    component: ItemComponent,
    children: [
      { 
        path: ':id', 
        component: ItemDetailsComponent,
        children: [
          { path: 'details', component: ItemDetailsComponent },
          { path: 'list', component: ItemListComponent }
        ]
      }
    ]
  },
  { path: '**', redirectTo: '' } // перенаправление на главную
];