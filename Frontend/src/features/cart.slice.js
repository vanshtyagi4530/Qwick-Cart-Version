import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addToCartApi, getCartApi, removeCartApi, updateCartQuantityApi } from "../api/cart.api";

const initialState = {
    cartItems: [],
    loading: true,
    error: null,
    totalQuantity: 0,
    totalPrice: 0,
    cartLength: 0,
};

export const addCartApi = createAsyncThunk("/cart/addtoCart", async (payload) => {
    const response = await addToCartApi(payload);
    return response;
}
);

export const getCart = createAsyncThunk("/cart/getCart", async () => {
    const response = await getCartApi();
    return response;
});

export const updateCartQuantity = createAsyncThunk("/cart/updateQuantity", async (payload) => {
    const { quantity, productId } = payload;
    const response = await updateCartQuantityApi(quantity, productId);
    return {
        productId,
        quantity,
        cart: response.cart,
    };
});

export const removeCart = createAsyncThunk("/cart/removCart", async (id) => {
    const response = await removeCartApi(id);
    return id;
});

const calculateTotals = (state) => {
    state.totalQuantity = 0;
    state.totalPrice = 0;

    state.cartItems.forEach((item) => {
        state.totalQuantity += item.quantity;
        state.totalPrice += item.price * item.quantity;
    });

    state.cartLength = state.cartItems.length;
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        clearCart: (state) => {
            state.cartItems = [];
            calculateTotals(state);
        },
    },

    extraReducers: (builder) => {
        builder

            // ADD TO CART
            .addCase(addCartApi.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(addCartApi.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload.cart.items;

                calculateTotals(state);
            })

            .addCase(addCartApi.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error while adding product to cart";
            })

            // GET CART
            .addCase(getCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(getCart.fulfilled, (state, action) => {
                state.loading = false;
                state.cartItems = action.payload.cartProducts;
                calculateTotals(state);
            })

            .addCase(getCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error while fetching cart";
            })

            .addCase(updateCartQuantity.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(updateCartQuantity.fulfilled, (state, action) => {
                state.loading = false;

                if (action.payload?.cart?.items) {
                    state.cartItems = action.payload.cart.items;
                } else {
                    const item = state.cartItems.find((item) => {
                        const product = item.product;
                        const itemProductId = product?._id || product?.toString?.();
                        return itemProductId === action.payload.productId;
                    });

                    if (item) {
                        item.quantity = action.payload.quantity;
                    }
                }

                calculateTotals(state);
            })

            .addCase(updateCartQuantity.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error while fetching cart";
            })


            .addCase(removeCart.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(removeCart.fulfilled, (state, action) => {
                state.loading = false;
                const productId = action.payload;
                state.cartItems = state.cartItems.filter((item) => item.product._id != productId);
                calculateTotals(state);
            })

            .addCase(removeCart.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || "Error while fetching cart";
            })
    },
});

export default cartSlice.reducer;
export const { clearCart } = cartSlice.actions;