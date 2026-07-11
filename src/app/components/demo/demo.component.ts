import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './demo.component.html',
  styleUrls: ['./demo.component.css']
})
export class DemoComponent {
  constructor(private toastr: ToastrService) {}

  // Bootstrap демонстрация
  showAlert(type: string): void {
    alert(`Это Bootstrap-уведомление типа: ${type}`);
  }

  // Toastr демонстрация
  showSuccess(): void {
    this.toastr.success('Операция выполнена успешно!', 'Успех');
  }

  showError(): void {
    this.toastr.error('Произошла ошибка!', 'Ошибка');
  }

  showWarning(): void {
    this.toastr.warning('Пожалуйста, проверьте данные', 'Предупреждение');
  }

  showInfo(): void {
    this.toastr.info('Новая информация', 'Информация');
  }

  // Bootstrap модалка
  openModal(): void {
    const modal = document.getElementById('exampleModal');
    if (modal) {
      import('bootstrap').then(bootstrap => {
        const modalInstance = new bootstrap.Modal(modal);
        modalInstance.show();
      });
    }
  }
}