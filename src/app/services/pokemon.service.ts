import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, timeout } from 'rxjs';
import { Pokemon } from '../models/pokemon';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  buscarPokemonAleatorio(): Observable<Pokemon> {
    // Math.random() gera um valor de 0 (inclusive) a 1 (exclusive).
    const id = Math.floor(Math.random() * 100) + 1;
    return this.http.get<Pokemon>(`${this.apiUrl}/${id}`).pipe(timeout(15000));
  }
}
