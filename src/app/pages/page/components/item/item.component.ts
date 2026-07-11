import { Component } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-item',
  standalone: false,  // ← Так как Item входит в NgModule
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent {}