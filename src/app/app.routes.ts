import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./ui/home/pages/home-page/home-page').then((m) => m.HomePage),
  },
  {
    path: 'pokedex',
    loadComponent: () => import('./ui/pokedex/pages/pokedex-page/pokedex-page').then((m) => m.PokedexPage),
  },
];
