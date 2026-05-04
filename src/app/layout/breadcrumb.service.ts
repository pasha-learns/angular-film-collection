import { Injectable, signal } from '@angular/core';

export interface BreadcrumbPiece {
  label: string;
  link?: string[];
}

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  readonly trail = signal<BreadcrumbPiece[]>([]);

  setHome(): void {
    this.trail.set([{ label: 'Home' }]);
  }

  setAbout(): void {
    this.trail.set([{ label: 'About' }]);
  }

  setFilm(title: string): void {
    this.trail.set([{ label: 'Home', link: ['/home'] }, { label: title }]);
  }

  setFilmMissing(): void {
    this.trail.set([{ label: 'Home', link: ['/home'] }, { label: 'Not found' }]);
  }

  setNotFound(): void {
    this.trail.set([{ label: '404' }]);
  }
}
