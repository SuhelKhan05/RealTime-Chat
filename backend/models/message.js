const mongoose = require("mongoose");
const { Schema } = mongoose;

const MessageSchema = new Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    message: {
      type: String,
     default:""
    },
    image:{
      type:String,
      default:""
    }
  },
  { timestamps: true },
);
const Message = mongoose.model("Message", MessageSchema);

module.exports = Message;
