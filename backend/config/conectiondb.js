import mongoose, { mongo } from "mongoose";

const connectionDB = async () => {
  try {
    await mongoose.connect(process.env.CONNECTION_STRING); // Aquí es donde falla si URI es undefined
    console.log("Conectado a MongoDB");
  } catch (error) {
    console.log(error);
  }
};

export default connectionDB;