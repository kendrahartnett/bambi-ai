import answerModel from "./answerModel.js";

const answerGetOne = async (req, res) => {
    const id = req.params.id;

    // Validation to ensure the ID is provided and valid
    if (!id) {
        return res.status(400).json({ "error": true, message: "Invalid or missing answer ID" });
    }

    try {
        const answer = await answerModel.findById(id);

        // Check if the answer was found
        if (!answer) {
            return res.status(404).json({ "error": true, message: "Answer not found" });
        }

        res.status(200).json({ "success": true, data: answer });
    } catch (err) {
        // Handle any errors that occur during the retrieval process
        console.error("Error retrieving answer:", err);
        res.status(500).json({ "error": true, message: "Internal Server Error" });
    }
};

export default answerGetOne;