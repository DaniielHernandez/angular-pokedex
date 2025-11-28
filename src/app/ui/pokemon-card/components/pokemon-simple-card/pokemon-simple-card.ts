import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '@domain/entity/pokemon-entity';

@Component({
  selector: 'pokemon-simple-card',
  imports: [CommonModule],
  templateUrl: './pokemon-simple-card.html',
  styleUrl: './pokemon-simple-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonSimpleCardComponent {
  pokemon = input.required<Pokemon>();
}
