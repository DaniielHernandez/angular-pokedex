import { Component, OnInit } from '@angular/core';
import { PokedexApi } from '../../../../domain/api/pokedex-api';

@Component({
  selector: 'app-pokedex-page',
  imports: [],
  templateUrl: './pokedex-page.html',
  styleUrl: './pokedex-page.scss',
})
export class PokedexPage implements OnInit {


  constructor(private pokedexApi: PokedexApi) { }

  ngOnInit(): void {
    this.pokedexApi.getPokemonList().subscribe(data => {
      console.log(data);
    });
  }
}
