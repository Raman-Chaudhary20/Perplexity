import axios from "axios"

const api = axios.create({
    baseURL: "http://localhost:3000/api/chat",
    withCredentials: true
})

export const sendMessage = async ({message, chatId})=>{
    const response = await api.post("/message", {message, chat: chatId})
    return response.data;
};

export const getChat = async ()=>{
    const response = await api.get("/")
    return response.data;
};

export const getMessages = async (chatId)=>{
    const response = await api.get(`/${chatId}/messages`, {chatId})
    return response.data;
};

export const deleteChat = async (chatId)=>{
    const response = await api.delete(`/${chatId}`, {chatId})
};