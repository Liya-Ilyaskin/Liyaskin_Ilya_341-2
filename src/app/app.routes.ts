import { Routes } from '@angular/router';
import { InlineComponent } from './components/inline/inline.component';

export const routes: Routes = [
  { path: '', component: InlineComponent },
  { path: 'open-graph', component: InlineComponent },
  { path: '**', redirectTo: '' }
];