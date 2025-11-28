import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeaderComponent } from '@shared/components/header/header';
import { FooterComponent } from '@shared/components/footer/footer';
import { CatalogHeaderComponent } from '@ui/pokedex/components/catalog-header/catalog-header';
import { PokemonCatalogComponent } from '@ui/pokedex/components/pokemon-catalog/pokemon-catalog';

@Component({
  selector: 'pokedex-page',
  imports: [HeaderComponent, FooterComponent, CatalogHeaderComponent, PokemonCatalogComponent],
  templateUrl: './pokedex-page.html',
  styleUrl: './pokedex-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokedexPage {}
