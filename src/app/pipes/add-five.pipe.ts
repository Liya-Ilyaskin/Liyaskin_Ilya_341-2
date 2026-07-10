import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addFive',
  standalone: true
})
export class AddFivePipe implements PipeTransform {

  transform(value: number): number {
    if (value === null || value === undefined) {
      return value;
    }
    return value + 5;
  }

}