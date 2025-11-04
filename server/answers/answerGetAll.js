import answerModel from "./answerModel.js"

const answerGetAll = async (req, res) => {

  const answers = await answerModel.find();

  // console.log("GetAllAnswers", answers)

  res.status(200).json({ success: true, answers: answers });
};

export default answerGetAll;
