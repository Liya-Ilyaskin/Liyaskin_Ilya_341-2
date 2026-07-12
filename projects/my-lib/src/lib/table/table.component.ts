import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'Активен' | 'Неактивен';
  registered: string;
}

@Component({
  selector: 'lib-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.css']
})
export class TableComponent {
  users: User[] = [
    {
      id: 1,
      name: 'Иван Петров',
      email: 'ivan@example.com',
      role: 'Администратор',
      status: 'Активен',
      registered: '2024-01-15'
    },
    {
      id: 2,
      name: 'Анна Сидорова',
      email: 'anna@example.com',
      role: 'Менеджер',
      status: 'Активен',
      registered: '2024-02-20'
    },
    {
      id: 3,
      name: 'Сергей Иванов',
      email: 'sergey@example.com',
      role: 'Разработчик',
      status: 'Неактивен',
      registered: '2024-03-10'
    },
    {
      id: 4,
      name: 'Елена Смирнова',
      email: 'elena@example.com',
      role: 'Дизайнер',
      status: 'Активен',
      registered: '2024-04-05'
    },
    {
      id: 5,
      name: 'Алексей Козлов',
      email: 'alexey@example.com',
      role: 'Разработчик',
      status: 'Активен',
      registered: '2024-05-12'
    }
  ];
}