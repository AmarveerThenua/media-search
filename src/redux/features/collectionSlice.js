import { toast, Bounce, Slide } from "react-toastify";

import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    items: JSON.parse(localStorage.getItem('collection')) || []
};
const collectionSlice = createSlice({
    name: "collection",
    initialState,
    reducers: {
        addCollection(state, action) {
            const alreadyExist = state.items.find(
                item => item.id === action.payload.id
            )
            if (!alreadyExist) {
                state.items.push(action.payload);
                localStorage.setItem("collection", JSON.stringify(state.items))
                toast.success("Collection Added", {
                    position: "top-center",
                    autoClose: 1000,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: true,
                    draggable: true,
                    progress: undefined,
                    theme: "dark",
                    transition: Slide,
                });
            }
        },
        removeCollection(state, action) {
            state.items = state.items.filter((item) => item.id !== action.payload.id)
            localStorage.setItem("collection", JSON.stringify(state.items));
            toast.remove("Collection Removed", {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Slide,
            });

        },
        clearCollection(state) {
            state.items = []
            localStorage.setItem("collection", JSON.stringify(state.items))
            toast.success("Collection Cleared", {
                position: "top-center",
                autoClose: 1000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",
                transition: Slide,
            });
        }
    }
})


export const { addCollection, removeCollection, clearCollection } = collectionSlice.actions
export default collectionSlice.reducer