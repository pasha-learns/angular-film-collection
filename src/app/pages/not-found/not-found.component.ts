import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbService } from '../../layout/breadcrumb.service';

@Component({
  selector: 'not-found-page',
  imports: [RouterLink],
  templateUrl: './not-found.component.html',
  styleUrl: './not-found.component.scss',
})
export class NotFoundPage {
  constructor() {
    inject(BreadcrumbService).setNotFound();
  }
}
