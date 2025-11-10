import answerModel from "./answerModel.js";

const answerDelete = async (req, res) => {
    const id = req.params.id;

    // Validation to ensure the ID is provided and valid
    if (!id) {
        return res.status(400).json({ "error": true, message: "Invalid or missing answer ID" });
    }

    try {
        const answer = await answerModel.findByIdAndDelete(id);

        // Check if the answer was found and deleted
        if (!answer) {
            return res.status(404).json({ "error": true, message: "Answer not found" });
        }

        res.status(200).json({ "success": true, message: "Answer successfully deleted" });
    } catch (err) {
        // Handle any errors that occur during the deletion process
        console.error("Error deleting answer:", err);
        res.status(500).json({ "error": true, message: "Internal Server Error" });
    }
};

export default answerDelete;