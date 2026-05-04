import { Component, computed, inject, signal } from '@angular/core';
import { AutofocusDirective } from '../../directives/autofocus.directive';
import { FilmCard } from '../../film-card/film-card.component';
import { BreadcrumbService } from '../../layout/breadcrumb.service';
import { FilmService } from '../../films/film.service';

@Component({
  selector: 'home',
  imports: [FilmCard, AutofocusDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomePage {
  private readonly filmService = inject(FilmService);

  readonly searchQuery = signal('');

  readonly filteredFilms = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const list = this.filmService.allFilms();
    if (!q) {
      return list;
    }
    return list.filter((f) => f.title.toLowerCase().includes(q));
  });

  constructor() {
    inject(BreadcrumbService).setHome();
  }

  onSearchInput(event: Event): void {
    const v = (event.target as HTMLInputElement).value;
    this.searchQuery.set(v);
  }

  onFavoriteToggle(id: number): void {
    this.filmService.toggleFavorite(id);
  }
}
