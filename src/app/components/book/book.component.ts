import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BooksService, Book } from '../../services/books.service';

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.css']
})
export class BookComponent implements OnInit {
  book: Book | undefined;

  constructor(private booksService: BooksService) { }

  ngOnInit(): void {
    // Получаем первую книгу из сервиса
    this.book = this.booksService.getFirstBook();
  }
}