import { computed, Injectable, signal } from '@angular/core';
import { Film } from './film.model';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private readonly films = signal<Film[]>([]);

  readonly allFilms = this.films.asReadonly();

  readonly loaded = signal(false);

  readonly favoriteFilms = computed(() => this.films().filter((f) => f.isFavorite));

  constructor() {
    fetch('/assets/data/films.json')
      .then((r) => r.json() as Promise<Film[]>)
      .then((data) => {
        this.films.set(data);
        this.loaded.set(true);
      })
      .catch((err) => {
        console.error('Failed to load films', err);
        this.loaded.set(true);
      });
  }

  getFilmById(id: number): Film | undefined {
    return this.films().find((f) => f.id === id);
  }

  toggleFavorite(id: number): void {
    this.films.update((list) =>
      list.map((f) => (f.id === id ? { ...f, isFavorite: !f.isFavorite } : f)),
    );
  }
}
