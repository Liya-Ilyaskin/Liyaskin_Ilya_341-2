import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddFivePipe } from './pipes/add-five.pipe';

interface User {
  id: number;
  name: string;
  age: number;
  city: string;
  registrationDate: Date;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddFivePipe],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'my-app';
  
  // Текущая дата для форматирования
  currentDate = new Date();
  
  // Массив объектов
  users: User[] = [
    { 
      id: 1, 
      name: 'Иван Петров', 
      age: 25, 
      city: 'Москва',
      registrationDate: new Date('2024-01-15')
    },
    { 
      id: 2, 
      name: 'Анна Сидорова', 
      age: 30, 
      city: 'Санкт-Петербург',
      registrationDate: new Date('2024-02-20')
    },
    { 
      id: 3, 
      name: 'Сергей Иванов', 
      age: 22, 
      city: 'Новосибирск',
      registrationDate: new Date('2024-03-10')
    },
    { 
      id: 4, 
      name: 'Елена Смирнова', 
      age: 28, 
      city: 'Екатеринбург',
      registrationDate: new Date('2024-04-05')
    },
    { 
      id: 5, 
      name: 'Алексей Козлов', 
      age: 35, 
      city: 'Казань',
      registrationDate: new Date('2024-05-12')
    }
  ];

  getAverageAge(): number {
    if (this.users.length === 0) return 0;
    const totalAge = this.users.reduce((sum, user) => sum + user.age, 0);
    return Math.round(totalAge / this.users.length);
  }
}