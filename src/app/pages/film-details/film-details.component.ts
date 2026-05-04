import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbService } from '../../layout/breadcrumb.service';
import { DurationPipe } from '../../pipes/duration.pipe';
import { FilmService } from '../../films/film.service';

@Component({
  selector: 'film-details',
  imports: [RouterLink, DurationPipe],
  templateUrl: './film-details.component.html',
  styleUrl: './film-details.component.scss',
})
export class FilmDetailsPage {
  private readonly filmService = inject(FilmService);
  private readonly breadcrumbs = inject(BreadcrumbService);

  readonly id = input.required<string>();

  readonly film = computed(() => {
    this.filmService.allFilms();
    const parsed = Number(this.id());
    if (Number.isNaN(parsed)) {
      return undefined;
    }
    return this.filmService.getFilmById(parsed);
  });

  constructor() {
    effect(() => {
      this.filmService.loaded();
      const parsed = Number(this.id());
      const f = this.film();
      if (Number.isNaN(parsed)) {
        this.breadcrumbs.setFilmMissing();
        return;
      }
      if (!this.filmService.loaded()) {
        return;
      }
      if (f) {
        this.breadcrumbs.setFilm(f.title);
      } else {
        this.breadcrumbs.setFilmMissing();
      }
    });
  }
}
