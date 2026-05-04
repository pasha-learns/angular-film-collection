import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about.component';
import { FilmDetailsPage } from './pages/film-details/film-details.component';
import { HomePage } from './pages/home/home.component';
import { Layout } from './layout/layout.component';
import { NotFoundPage } from './pages/not-found/not-found.component';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'home' },
      {
        path: 'home',
        component: HomePage,
        data: { breadcrumb: 'Home' },
      },
      {
        path: 'about',
        component: AboutPage,
        data: { breadcrumb: 'About' },
      },
      {
        path: 'film/:id',
        component: FilmDetailsPage,
      },
      {
        path: '**',
        component: NotFoundPage,
        data: { breadcrumb: '404 Not Found' },
      },
    ],
  },
];
