import { Component, OnInit, OnDestroy } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-inline',
  standalone: true,
  imports: [],
  templateUrl: './inline.component.html',
  styleUrls: ['./inline.component.css']
})
export class InlineComponent implements OnInit, OnDestroy {
  private routerSubscription: Subscription | null = null;

  constructor(
    private meta: Meta,
    private titleService: Title,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Подписываемся на события навигации
    this.routerSubscription = this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.updateMetaTags();
      });

    // Обновляем при первом заходе
    this.updateMetaTags();
  }

  ngOnDestroy(): void {
    // Отписываемся, чтобы избежать утечек памяти
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  private updateMetaTags(): void {
    const currentUrl = this.router.url;
    console.log('Текущий URL:', currentUrl);

    if (currentUrl === '/open-graph') {
      // Обновляем для страницы Open Graph
      this.titleService.setTitle('Open Graph Page');
      
      // Удаляем старые теги (опционально, но помогает избежать дублирования)
      this.meta.removeTag("property='og:title'");
      this.meta.removeTag("property='og:type'");
      this.meta.removeTag("property='og:url'");
      
      // Добавляем новые
      this.meta.updateTag({ property: 'og:title', content: 'The Rock' });
      this.meta.updateTag({ property: 'og:type', content: 'video.movie' });
      this.meta.updateTag({ property: 'og:url', content: '//www.imdb.com/title/tt0117500/' });
      
      console.log('✅ Установлены теги Open Graph');
    } else {
      // Для главной страницы
      this.titleService.setTitle('Desk Page');
      
      // Удаляем старые теги Open Graph, если они есть
      this.meta.removeTag("property='og:title'");
      this.meta.removeTag("property='og:type'");
      this.meta.removeTag("property='og:url'");
      
      // Устанавливаем основной тег
      this.meta.updateTag({ name: 'og:desc', content: 'root_desc' });
      
      console.log('✅ Установлен тег og:desc');
    }
  }
}