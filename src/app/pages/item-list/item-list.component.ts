import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [],
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.css']
})
export class ItemListComponent implements OnInit {
  listParam: string | null = null;
  enableParam: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Получаем параметры запроса
    this.route.queryParamMap.subscribe(params => {
      this.listParam = params.get('list');
      this.enableParam = params.get('enable');
      
      console.log('Параметры запроса:');
      console.log('list =', this.listParam);
      console.log('enable =', this.enableParam);
    });
  }
}