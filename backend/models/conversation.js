const mongoose = require("mongoose");
const { Schema } = mongoose;

const ConversationSchema = new Schema(
  {
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],

    messages:[
      {
         type: mongoose.Schema.Types.ObjectId,
         ref:"Message"
      },
    ],
  },
  { timestamps: true },
);
const Conversation = mongoose.model("Conversation", ConversationSchema);

module.exports = Conversation;
