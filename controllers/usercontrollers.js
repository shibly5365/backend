import usermodel from "../models/user.js";

export const createuser = async (req, res) => {
  try {
    const user = await usermodel.create(req.body);
    res.json(user);
  } catch (error) {
    console.log("user erro", error);
    res.json({ msg: "not founded user" });
  }
};

export const getallUser = async (req, res) => {
  try {
    const user = await usermodel.find();
    console.log(user);
    if (user.length === 0) {
      return res.status(404).json({ msg: "not user" });
    }
    return res.status(200).json({
      message: req.text,
      user: user,
    });
  } catch (error) {
    console.log(error);

    res.json({ msg: "something in wron" });
  }
};
