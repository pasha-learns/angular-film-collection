import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { BreadcrumbNav } from './breadcrumb-nav/breadcrumb-nav.component';

@Component({
  selector: 'layout',
  imports: [RouterOutlet, BreadcrumbNav, RouterLink, RouterLinkActive],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class Layout {}
