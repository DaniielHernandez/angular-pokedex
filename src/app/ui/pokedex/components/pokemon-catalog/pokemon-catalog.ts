import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokedexApi } from '@domain/api/pokedex-api';
import { Pokemon } from '@domain/entity/pokemon-entity';
import { PokemonCardComponent } from '@ui/pokemon-card/components/pokemon-card/pokemon-card';

@Component({
  selector: 'pokemon-catalog',
  imports: [CommonModule, PokemonCardComponent],
  templateUrl: './pokemon-catalog.html',
  styleUrl: './pokemon-catalog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonCatalogComponent implements OnInit {
  pokemons = signal<Pokemon[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  currentPage = signal(0);
  pageSize = signal(12);
  totalPokemon = signal(0);

  constructor(private pokedexApi: PokedexApi) {}

  ngOnInit() {
    this.loadPokemonList();
  }

  loadPokemonList() {
    this.loading.set(true);
    this.error.set(null);

    const offset = this.currentPage() * this.pageSize();

    this.pokedexApi.getPokemonList(this.pageSize(), offset).subscribe({
      next: (response: any) => {
        this.totalPokemon.set(response.count);
        const pokemonNames = response.results.map((p: any) => p.name);
        let loadedCount = 0;
        const pokemonDetails: Pokemon[] = [];

        pokemonNames.forEach((name: string) => {
          this.pokedexApi.getPokemonByName(name).subscribe({
            next: (data) => {
              pokemonDetails.push(data);
              loadedCount++;

              if (loadedCount === pokemonNames.length) {
                this.pokemons.set(pokemonDetails);
                this.loading.set(false);
              }
            },
            error: (err) => {
              console.error('Error cargando Pokémon:', err);
              this.error.set('Error al cargar los Pokémons');
              this.loading.set(false);
            },
          });
        });
      },
      error: (err) => {
        console.error('Error cargando lista:', err);
        this.error.set('Error al cargar la lista de Pokémons');
        this.loading.set(false);
      },
    });
  }

  nextPage() {
    if ((this.currentPage() + 1) * this.pageSize() < this.totalPokemon()) {
      this.currentPage.update((page) => page + 1);
      this.loadPokemonList();
      window.scrollTo(0, 0);
    }
  }

  previousPage() {
    if (this.currentPage() > 0) {
      this.currentPage.update((page) => page - 1);
      this.loadPokemonList();
      window.scrollTo(0, 0);
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalPokemon() / this.pageSize());
  }

  get currentPageNumber(): number {
    return this.currentPage() + 1;
  }
}
