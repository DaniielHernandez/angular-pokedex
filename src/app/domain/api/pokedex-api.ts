import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PokedexApi {
  private baseUrl = environment.baseUrlPokeApi;

  constructor(private http: HttpClient) {}

  getPokemonList(limit: number = 20, offset: number= 1) {
    return this.http.get(`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`);
  }
}
