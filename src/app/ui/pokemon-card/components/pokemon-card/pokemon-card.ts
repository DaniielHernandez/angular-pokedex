import { Component, ChangeDetectionStrategy, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Pokemon } from '@domain/entity/pokemon-entity';

@Component({
  selector: 'pokemon-card',
  imports: [CommonModule],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PokemonCardComponent {
  pokemon = input.required<Pokemon>();

  getStatWidth(baseStat: string): number {
    return (parseInt(baseStat) / 255) * 100;
  }
}
