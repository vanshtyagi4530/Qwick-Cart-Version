import axios from "axios";

const orderApi = axios.create({
    baseURL: "http://localhost:3000/api/order",
    withCredentials: true
})

export const createOrderApi = async function (payload) {
    try {
        const response = await orderApi.post("/create", payload);
        return response.data;
    } catch (err) {
        throw err;
    }
}

export const getAllOrdersApi = async function () {
    try {
        const response = await orderApi.get("/allOrders");
        return response.data;
    } catch (err) {
        throw err;
    }
}

export const updateOrderStatusApi = async function (id, payload) {
    try {
        const response = await orderApi.put(`/status/${id}`, payload);
        return response.data;
    } catch (err) {
        throw err;
    }
}