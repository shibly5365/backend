import mongoose from "mongoose";

const ConnectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/newtest");
    console.log("Db Connected");
  } catch (error) {
    console.log("Db Connection faild",error);
    process.exit(1);
  }
};

export default ConnectDb