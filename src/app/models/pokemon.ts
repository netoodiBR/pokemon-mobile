// Campos utilizados da resposta JSON da PokéAPI.
export interface Pokemon {
  id: number;
  name: string;
  weight: number;
  sprites: {
    front_default: string | null;
  };
}
