
import { toast, Slide } from "react-toastify";
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: JSON.parse(localStorage.getItem("collection")) || []
};

const collectionSlice = createSlice({
    name: "collection",
    initialState,
    reducers: {
        addCollection(state, action) {
            const alreadyExist = state.items.find(
                item =>
                    item.id === action.payload.id &&
                    item.type === action.payload.type
            );

            if (!alreadyExist) {
                state.items.push(action.payload);

                localStorage.setItem(
                    "collection",
                    JSON.stringify(state.items)
                );

                toast.success("Collection Added", {
                    position: "top-center",
                    autoClose: 1000,
                    theme: "dark",
                    transition: Slide
                });
            } else {
                toast.info("Already in Collection", {
                    position: "top-center",
                    autoClose: 1000,
                    theme: "dark",
                    transition: Slide
                });
            }
        },

        removeCollection(state, action) {
            state.items = state.items.filter(
                item =>
                    !(
                        item.id === action.payload.id &&
                        item.type === action.payload.type
                    )
            );

            localStorage.setItem(
                "collection",
                JSON.stringify(state.items)
            );

            toast.success("Collection Removed", {
                position: "top-center",
                autoClose: 1000,
                theme: "dark",
                transition: Slide
            });
        },

        clearCollection(state) {
            state.items = [];

            localStorage.setItem(
                "collection",
                JSON.stringify(state.items)
            );

            toast.success("Collection Cleared", {
                position: "top-center",
                autoClose: 1000,
                theme: "dark",
                transition: Slide
            });
        }
    }
});

export const {
    addCollection,
    removeCollection,
    clearCollection
} = collectionSlice.actions;

export default collectionSlice.reducer;
