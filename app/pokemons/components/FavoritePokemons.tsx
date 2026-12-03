'use client'

import { useAppSelector } from '@/app/store'
import { PokemonGrid } from './PokemonGrid'
import { useEffect, useState } from 'react'
import { IoHeartOutline } from 'react-icons/io5'

export default function FavoritePokemons()  {

    const favoritePokemons = useAppSelector(state => Object.values(state.pokemons.favorites))
   // const [pokemons, setPokemons] = useState(favoritePokemons) //Comprobar porque no funciona (Se pretendía que se quedasen los favoritos al quitarlos y que al cambiar de página desapareciesen)
    
   // useEffect(() => {
     // setPokemons(favoritePokemons)
   // })
    
    return(
        <PokemonGrid pokemons={ favoritePokemons }/>

    )
}

export const NoFavorites = () => {
  return(
    <div className="flex flex-col h-[50vh] items-center justify-center">
      <IoHeartOutline size={100} className="text-red-500"/>
      <span>No hay favoritos</span>
    </div>
  )
}