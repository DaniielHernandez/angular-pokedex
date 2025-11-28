import { Pokemon } from '@domain/entity/pokemon-entity';
import { PokemonApiResponse } from '@domain/models/pokemon-api.interface';

export class PokemonMapper {
  static mapFromApi(response: PokemonApiResponse): Pokemon {
    return {
      id: response.id,
      name: response.name.charAt(0).toUpperCase() + response.name.slice(1),
      types: response.types.map((t) => t.type.name),
      imgUrl: response.sprites.other['official-artwork'].front_default,
      abilities: response.abilities.map((a) => a.ability.name),
      stats: response.stats.map((s) => ({
        base_stat: s.base_stat.toString(),
        name_stat: s.stat.name,
      })),
    };
  }
}
