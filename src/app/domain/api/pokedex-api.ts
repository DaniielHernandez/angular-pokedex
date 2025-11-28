import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '@environments/environment';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Pokemon } from '@domain/entity/pokemon-entity';
import { PokemonApiResponse } from '@domain/models/pokemon-api.interface';
import { PokemonMapper } from '@domain/mappers/pokemon.mapper';

@Injectable({
  providedIn: 'root',
})
export class PokedexApi {
  private baseUrl = environment.baseUrlPokeApi;

  constructor(private http: HttpClient) {}

  getPokemonList(limit: number = 20, offset: number = 1) {
    return this.http.get(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
  }

  getPokemonByName(name: string): Observable<Pokemon> {
    return this.http
      .get<PokemonApiResponse>(`${this.baseUrl}/pokemon/${name.toLowerCase()}`)
      .pipe(
        map((response) => PokemonMapper.mapFromApi(response))
      );
  }

  getPokemonById(id: number): Observable<Pokemon> {
    return this.http
      .get<PokemonApiResponse>(`${this.baseUrl}/pokemon/${id}`)
      .pipe(
        map((response) => PokemonMapper.mapFromApi(response))
      );
  }
}
