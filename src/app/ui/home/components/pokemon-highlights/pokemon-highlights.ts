import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { PokedexApi } from '@domain/api/pokedex-api';
import { Pokemon } from '@domain/entity/pokemon-entity';
import { PokemonSimpleCardComponent } from '@ui/pokemon-card/components/pokemon-simple-card/pokemon-simple-card';

@Component({
  selector: 'pokemon-highlights',
  imports: [CommonModule, PokemonSimpleCardComponent],
  templateUrl: './pokemon-highlights.html',
  styleUrl: './pokemon-highlights.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonHighlightsComponent implements OnInit {
  pokemons = signal<Pokemon[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  constructor(
    private pokedexApi: PokedexApi,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadPokemons();
  }

  loadPokemons() {
    this.loading.set(true);
    this.error.set(null);

    const pokemonIds = [1, 4, 7, 12, 25, 133];
    let loadedCount = 0;
    const pokemonDetails: Pokemon[] = [];

    pokemonIds.forEach((id) => {
      this.pokedexApi.getPokemonById(id).subscribe({
        next: (data) => {
          pokemonDetails.push(data);
          loadedCount++;

          if (loadedCount === pokemonIds.length) {
            this.pokemons.set(pokemonDetails);
            this.loading.set(false);
          }
        },
        error: (err) => {
          console.error(`Error cargando Pokémon ${id}:`, err);
          this.error.set('Error al cargar los Pokémons');
          this.loading.set(false);
        },
      });
    });
  }

  goToCatalog() {
    this.router.navigate(['/pokedex']);
  }
}


