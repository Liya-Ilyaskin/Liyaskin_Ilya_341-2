import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'meta-app';

  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    // Устанавливаем заголовок страницы
    this.titleService.setTitle('Desk Page');

    // Устанавливаем мета-тег og:desc
    this.meta.updateTag({ name: 'og:desc', content: 'root_desc' });
  }
}