import axios from "axios";
import type { User } from "../types/user";


const Api_url = "https://jsonplaceholder.typicode.com/users"

export const fetchUsers = async (): Promise<User[]> => {
    const response = await axios.get<User[]>(Api_url);

    return response.data.map((user)=>({
        id:user.id,
        name:user.name,
        username:user.username,
        email:user.email
    }))
}