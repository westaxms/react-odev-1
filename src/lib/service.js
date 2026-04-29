import axios from "axios";

export default async function getData(userId) {
    try {
        
        const userResponse = await axios.get(
            `https://jsonplaceholder.typicode.com/users/${userId}`
        );

        
        const postResponse = await axios.get(
            `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );

        
        const result = {
            ...userResponse.data,
            posts: postResponse.data
        };

        return result;

    } catch (error) {
        console.log("hata oluştu:", error);
    }
}