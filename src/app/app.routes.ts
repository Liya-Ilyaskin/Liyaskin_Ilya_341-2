import { Routes } from '@angular/router';
import { MainComponent } from './components/main/main.component';

export const routes: Routes = [
  { path: '', component: MainComponent },
  { 
    path: 'page', 
    loadChildren: () => import('./pages/page/page.module').then(m => m.PageModule)
  }
];