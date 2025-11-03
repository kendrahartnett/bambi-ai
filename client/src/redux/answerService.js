import axios from "axios"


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

          answerSaveFavorite: async (id, favorite) => {
        return await axios.put(
          `${import.meta.env.VITE_NODE_API}/answers/${id}/favorite`,
          favorite
        )
      },

    answerGetAll: async () => {
        return await axios.get(`${import.meta.env.VITE_NODE_API}/answers`)
    },
}

export default answerService
