import { Component, inject } from '@angular/core';
import { BreadcrumbService } from '../../layout/breadcrumb.service';

@Component({
  selector: 'about-page',
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutPage {
  constructor() {
    inject(BreadcrumbService).setAbout();
  }
}
