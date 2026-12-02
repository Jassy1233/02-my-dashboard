'use cache'

import FavoritePokemons from "@/app/pokemons/components/FavoritePokemons";
import { PokemonGrid } from "@/app/pokemons/components/PokemonGrid";
import { PokemonsReponse } from "@/app/pokemons/interfaces/pokemons-response";
import { SimplePokemon } from "@/app/pokemons/interfaces/simple-pokemon";
import { Metadata } from "next";
import { Suspense } from "react";
import { IoHeartOutline } from "react-icons/io5";

export const metadata:Metadata = {
    title: 'Favoritos',
    description: 'Pokemons favoritos'
}



export default async function PokemonsPage() {

  
  return (
    <div className="flex flex-col">

      <span className="text-5xl my-2">Pokemons favoritos <small>Global State</small></span>
      
        <FavoritePokemons />

    </div>
  );
}