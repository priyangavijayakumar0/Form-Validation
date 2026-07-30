
import mongoose from "mongoose";

const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
  mobile: String,
  password: String
});

export default mongoose.model("Form", formSchema);
