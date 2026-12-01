"use cache"

import { PokemonGrid } from "@/app/pokemons/components/PokemonGrid";
import { PokemonsReponse } from "@/app/pokemons/interfaces/pokemons-response";
import { SimplePokemon } from "@/app/pokemons/interfaces/simple-pokemon";
import { Metadata } from "next";

export const metadata:Metadata = {
    title: 'Favoritos',
    description: 'Pokemons favoritos'
}



export default async function FavoritesPage() {

  
  return (
    <div className="flex flex-col">

      <span className="text-5xl my-2">Pokemons favoritos <small>Global State</small></span>
      
      <PokemonGrid pokemons={ [] } />

    </div>
  );
}