import { SimplePokemon } from '@/app/pokemons';
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface PokemonsState {
    favorites: {[key: string]: SimplePokemon}
}

const getInitialState = (): PokemonsState => {
    //if (typeof localStorage === 'undefined') return {}

    const favorites = JSON.parse(localStorage.getItem('favorites-pokemons') ?? '{}') 

    return favorites
}

const initialState: PokemonsState = {
    favorites: {},
    //...getInitialState()
}

const pokemonsSlice = createSlice({
    name: 'Pokemons',
    initialState,
    reducers: {

        setFavoritePokemons(state, action: PayloadAction<{ [key: string]:SimplePokemon }>){
            state.favorites = action.payload
        },

        toggleFavorite(state, action: PayloadAction<SimplePokemon>){
            const pokemon = action.payload //Informacion del pokemon
            const { id } = pokemon //Cogemos la id
            if(!!state.favorites[id]){ //Si existe le quitamos de favoritos
                delete state.favorites[id]
                //return; //Para que no continue
            } else {

            state.favorites[id] = pokemon //Lo añadimos a initialState
        
            }

            //TODO: No se debe de hacer en redux
            localStorage.setItem('favorites-pokemons', JSON.stringify(state.favorites));
        },
    }
});

export const { toggleFavorite, setFavoritePokemons } = pokemonsSlice.actions
export default pokemonsSlice.reducer