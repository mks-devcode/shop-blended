import axios from "axios";
import { BASE_URL, ENDPOINTS } from "./constants";

export async function fetchAllCategories() {
    const response = await axios.get(`${BASE_URL}${ENDPOINTS.allCategories}`);
    console.log(response.data);
    return response.data;
};