import answerModel from "./answerModel.js"; // Adjust the import path as necessary

const updateFavorite = async (req, res) => {
  const { id } = req.params
  const { id: answerId, favorite } = req.body
  console.log(req.body)
  console.log("favorited:", favorite, answerId, id)

  try {
 
    const updatedAnswer = await answerModel.findByIdAndUpdate(
      id,
      { $set: { favorite: favorite } }, 
      { new: true } 
    );

    if (!updatedAnswer) {
      return res.status(404).json({ success: false, message: "Answer not found" });
    }

    console.log("Updated Answer:", updatedAnswer);
    res.status(200).json({ success: true, answer: updatedAnswer });
  } catch (err) {
    console.error("Error updating favorite status:", err);
    res.status(500).send(err);
  }
};

export default updateFavorite;