import axios from "axios"
import answerDelete from "../../../server/answers/answerDelete"

const answerService = {
    answerCreate: async (answerForm) => {
        console.log("ANSWER CREATE SERVICE: ", answerForm)
        return await axios.post(`${import.meta.env.VITE_NODE_API}/answers`, answerForm)
        console.log("response service", response)
        return response
    },

    // saveFavorite: async (favorite) => {
    //     return await axios.put(`${import.meta.env.VITE_NODE_API}/answers/fav`, favorite)
    // },

    updateFavorite: async (favorited) => {
        console.log("Service favorited: ", favorited)
        return await axios.put(`${import.meta.env.VITE_NODE_API}/answers/${favorited.id}/favorite`,  favorited )
    },

    answerGetAll: async () => {
        return await axios.get(`${import.meta.env.VITE_NODE_API}/answers`)
    },

    answerDelete: async (id) => {
        console.log("Attempting to DELETE answer", id)

        const response = await axios.delete(`${import.meta.env.VITE_NODE_API}/answers/${id}`)
        console.log("Successfully deleted answer with ID:", id);
        return response
    },

          answerGetOne: async (id) => {
        return await axios.get(
          `${import.meta.env.VITE_NODE_SERVER_URL}/answers/details/${id}`
        )
      },
}

export default answerService
