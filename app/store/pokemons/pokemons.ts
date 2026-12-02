import { SimplePokemon } from '@/app/pokemons';
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface PokemonsState {
    [key: string]: SimplePokemon
}

const getInitialState = (): PokemonsState => {
    if (typeof localStorage === 'undefined') return {}
    const favorites = JSON.parse(localStorage.getItem('favorites-pokemons') ?? '{}') 
    return favorites
}

const initialState: PokemonsState = {...getInitialState()}

const pokemonsSlice = createSlice({
    name: 'Pokemons',
    initialState,
    reducers: {
        toggleFavorite(state, action: PayloadAction<SimplePokemon>){
            const pokemon = action.payload //Informacion del pokemon
            const { id } = pokemon //Cogemos la id
            if(!!state[id]){ //Si existe le quitamos de favoritos
                delete state[id]
                //return; //Para que no continue
            } else {

            state[id] = pokemon //Lo añadimos a initialState
        
            }

            //TODO: No se debe de hacer en redux
            localStorage.setItem('favorites-pokemons', JSON.stringify(state));
        },
    }
});

export const { toggleFavorite } = pokemonsSlice.actions
export default pokemonsSlice.reducer