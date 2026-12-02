import { Component } from '@angular/core';
import { finalize } from 'rxjs';
import { Pokemon } from '../models/pokemon';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.page.html'
})
export class HomePage {
  pokemon: Pokemon | null = null;
  carregando = false;
  erro = '';

  constructor(private pokemonService: PokemonService) {}

  buscarPokemon(): void {
    if (this.carregando) return;
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemonAleatorio()
      .pipe(finalize(() => this.carregando = false))
      .subscribe({
        next: pokemon => this.pokemon = pokemon,
        error: () => {
          this.erro = 'Não foi possível buscar o Pokémon. Verifique sua conexão e tente novamente.';
        }
      });
  }
}
