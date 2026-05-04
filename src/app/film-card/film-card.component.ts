import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Film } from '../films/film.model';

@Component({
  selector: 'app-film-card',
  imports: [RouterLink],
  templateUrl: './film-card.component.html',
  styleUrl: './film-card.component.scss',
})
export class FilmCard {
  readonly film = input.required<Film>();
  readonly favoriteToggled = output<number>();

  onFavoriteClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.favoriteToggled.emit(this.film().id);
  }
}
