import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './item-details.component.html',
  styleUrls: ['./item-details.component.css']
})
export class ItemDetailsComponent implements OnInit {
  itemId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Получаем параметр маршрута :id
    this.route.paramMap.subscribe(params => {
      this.itemId = params.get('id');
      console.log('Параметр маршрута (id):', this.itemId);
    });
  }
}