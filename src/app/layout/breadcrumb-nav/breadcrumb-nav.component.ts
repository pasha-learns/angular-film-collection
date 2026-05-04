import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BreadcrumbService } from '../breadcrumb.service';

@Component({
  selector: 'app-breadcrumb-nav',
  imports: [RouterLink],
  templateUrl: './breadcrumb-nav.html',
  styleUrl: './breadcrumb-nav.scss',
})
export class BreadcrumbNav {
  private readonly breadcrumbs = inject(BreadcrumbService);

  protected readonly trail = this.breadcrumbs.trail;
}
