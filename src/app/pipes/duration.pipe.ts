import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'duration',
  standalone: true,
})
export class DurationPipe implements PipeTransform {
  transform(minutes: number): string {
    if (minutes < 0 || !Number.isFinite(minutes)) {
      return '';
    }
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h > 0 && m === 0) {
      return `${h}h`;
    }
    if (h === 0) {
      return `${m}min`;
    }
    return `${h}h ${m}min`;
  }
}
