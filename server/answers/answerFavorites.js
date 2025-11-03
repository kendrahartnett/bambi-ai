import answerModel from "./answerModel.js";

const answerFavorites = async (req, res) => {
  const getFavorites = await answerModel.aggregate([{
    $match: { favorite: true }
  }])

  console.log("getFavorites", getFavorites)
  res.status(200).json({ success: true, favorites: getFavorites})
}

export default answerFavorites