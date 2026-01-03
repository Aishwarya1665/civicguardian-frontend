import axios from "axios";

// Base URL of your Spring Boot backend
const api = axios.create({
    baseURL: "http://localhost:8080/api",
});

export default api;
