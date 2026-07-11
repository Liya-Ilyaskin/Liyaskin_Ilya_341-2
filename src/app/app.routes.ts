import { Routes } from '@angular/router';
import { DemoComponent } from './components/demo/demo.component';

export const routes: Routes = [
  { path: '', component: DemoComponent },
  { path: '**', redirectTo: '' }
];