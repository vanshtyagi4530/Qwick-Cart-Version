import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { createOrderApi } from "../api/order.api";
import { getAllOrdersApi } from "../api/order.api";
import { updateOrderStatusApi } from "../api/order.api";

const initialState = {
    orders: {},
    currentOrder: null,
    loading: false,
    error: null,
    totalOrders: 0,
};

export const createOrder = createAsyncThunk("/order/create", async (payload) => {
    const response = await createOrderApi(payload);
    console.log(response.orderDetails._id);
    return response.orderDetails._id;
})

export const getAllOrders = createAsyncThunk("/order/getAllOrders", async () => {
    const response = await getAllOrdersApi();
    console.log(response.orderDetails);
    return response.orderDetails;
})

export const updateOrderStatus = createAsyncThunk("/order/updateOrderStatus", async ({ id, status }) => {
    const response = await updateOrderStatusApi(id, { status });
    return response.orderDetails;
})

const orderSlice = createSlice({
    name: "order",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false;
                state.error = false;
                state.orders = action.payload;

            })
            .addCase(createOrder.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
            })

            .addCase(getAllOrders.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(getAllOrders.fulfilled, (state, action) => {
                state.loading = false;
                state.error = false;
                state.orders = action.payload;

            })
            .addCase(getAllOrders.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
            })

            .addCase(updateOrderStatus.pending, (state) => {
                state.loading = true;
                state.error = false;
            })
            .addCase(updateOrderStatus.fulfilled, (state, action) => {
                state.loading = false;
                state.error = null;

                state.orders = state.orders.map((order) =>
                    order._id === action.payload._id
                        ? {
                            ...order,
                            status: action.payload.status
                        }
                        : order
                );
            })
            .addCase(updateOrderStatus.rejected, (state, action) => {
                state.loading = false;
                state.error = true;
            });


    }
});

export default orderSlice.reducer;