import axios from "axios";

const API = axios.create({
  // Make sure this matches your Spring Boot port (8080) and mapping (/tasks)
  baseURL: "http://localhost:8080/tasks", 
});

export default API;