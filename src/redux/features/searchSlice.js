import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    query: "",
    activeTab: "photos",
    result: [],
    loading: false,
    error: null

}
const searchSlice = createSlice({
    name: "search",
    initialState,
    reducers: {
        setQuery(state, action) {
            state.query = action.payload;
        },
        setActiveTab(state, action) {
            state.activeTab = action.payload
        },
        setResults(state, action) {
            state.result = action.payload;
            state.loading = false
        },
        setLoading(state) {
            state.loading = true
            state.error = false
        },
        setError(state, aciton) {
            state.error = aciton.payload;
            state.loading = false;
        },
        setClearResults(state) {
            state.result = []
        }
    }
})

export const {
    setQuery,
    setActiveTab,
    setResults,
    setLoading,
    setError,
    setClearResults
} = searchSlice.actions;

export default searchSlice.reducer;