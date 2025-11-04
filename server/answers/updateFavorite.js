import answerModel from "./answerModel.js"; // Adjust the import path as necessary

const updateFavorite = async (req, res) => {
  const { id } = req.params; // Assuming you are passing the answer ID in the URL parameters

  try {
    // Find the answer by its ID and update its favorite status to true
    const updatedAnswer = await answerModel.findByIdAndUpdate(
      id,
      { $set: { favorite: true } }, // Use MongoDB's update operator to set the favorite field to true
      { new: true } // This option ensures that the updated document is returned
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