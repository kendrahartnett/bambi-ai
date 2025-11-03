import answerModel from "./answerModel.js";


const addFavorites = async (req, res) => {

  try {
    const filter = { favorite: true}
    const update = { favorite: true}


    const updateFavs = await answerModel.findOneAndUpdate(
      filter, 
      update,
      { new: true }
    );
  console.log("updateFavs", updateFavs)
    res.status(200).json({ success: true, answer: updateFavs });
  }

  catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
};

export default addFavorites;
