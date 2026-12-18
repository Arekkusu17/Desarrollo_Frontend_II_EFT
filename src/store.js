import { configureStore, createSlice } from '@reduxjs/toolkit';
const initialState = { genre: '', search: '' };
const filters = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        chooseGenre(state, action) {
            state.genre = action.payload;
        },
        setSearch(state, action) {
            state.search = action.payload;
        },
        clearFilters() {
            return initialState;
        },
    },
});
export const { chooseGenre, setSearch, clearFilters } = filters.actions;
export function createStore() {
    return configureStore({ reducer: { filters: filters.reducer } });
}
