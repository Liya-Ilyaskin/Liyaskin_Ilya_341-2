import { Injectable } from '@angular/core';

export interface Book {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class BooksService {
  private books: Book[] = [
    {
      postId: 1,
      id: 1,
      name: "id labore ex et quam laborum",
      email: "Eliseo@gardner.biz",
      body: "laudantium enim quasi est quidem magnam voluptate ipsam eos\ntempora quo necessitatibus\ndolor quam autem quasi\nreiciendis et nam sapiente accusantium"
    },
    {
      postId: 1,
      id: 2,
      name: "quo vero reiciendis velit similique earum",
      email: "Jaycee@gardner.biz",
      body: "est natus enim nihil est dolore omnis voluptatem numquam\net omnis occaecati quod ullam at\nvoluptatem error expedita pariatur\nnihil sint nostrum voluptatem reiciendis et"
    },
    {
      postId: 1,
      id: 3,
      name: "odio adipisci rerum aut animi",
      email: "Nikita@garfield.biz",
      body: "quia molestiae reprehenderit quasi aspernatur\naut expedita occaecati aliquam eveniet laudantium\nomnis quibusdam delectus saepe quia accusamus maiores nam est\ncum et ducimus et vero voluptates excepturi deleniti ratione"
    }
  ];

  constructor() { }

  // Метод, возвращающий все книги
  getBooks(): Book[] {
    return this.books;
  }

  // Метод, возвращающий одну книгу (первую из массива)
  getFirstBook(): Book | undefined {
    return this.books.length > 0 ? this.books[0] : undefined;
  }

  // Метод для получения книги по id
  getBookById(id: number): Book | undefined {
    return this.books.find(book => book.id === id);
  }
}