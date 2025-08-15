import axios from 'axios'

export const instance = axios.create({
    baseURL: 'https://689c9a8d58a27b18087ece61.mockapi.io/api/',
})