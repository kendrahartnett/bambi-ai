import answerModel from "./answerModel.js";

const answerDelete = async (req, res) => {
    const { id } = req.params
 
    
console.log(id)
            //Validation goes here
            
            const answer = await answerModel.findOneAndDelete({ _id: id})
          console.log("answer", answer)
    res.status(200).json({ "success": true})
}

export default answerDelete
