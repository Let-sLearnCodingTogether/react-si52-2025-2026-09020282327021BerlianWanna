import axios from "axios";

const ApiClient = axios.create({
    baseURL : "http://localhost:300/api",
    headers : {
        "Accept" : "application/json"
    }
})

export default ApiClient