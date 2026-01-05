import axios from 'axios'
import {server_url_api } from './config.js'

const api = axios.create({
    baseURL : server_url_api,
    withCredentials : true
})

export const getAllMovies = async()=>{
    try {
       const response = await api.get('/api/movie/all-movies')
       return response.data
    } catch (error) {
        console.log(error)
    }
}