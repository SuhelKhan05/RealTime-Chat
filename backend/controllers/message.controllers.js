const uploadCloudinary = require("../config/cloudinary");
const Conversation = require("../models/conversation");
const Message = require("../models/message");
const { getReceiverSocketId, io } = require("../socket/socket");

module.exports.sendMessage = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params;
    let { message } = req.body;
    let image;
    if (req.file) {
      image = await uploadCloudinary(req.file.path);
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    });

    let newMessage = await Message.create({
      sender,
      receiver,
      message,
      image,
    });

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [sender, receiver],
        messages: [newMessage._id],
      });
    } else {
      conversation.messages.push(newMessage._id);
      await conversation.save();
    }

    const receiverSocketId = getReceiverSocketId(receiver);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }
    return res.status(200).json(newMessage);
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({ message: `send Message Error ${error}` });
  }
};

// get Message

module.exports.getMessages = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params;
    let conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    }).populate("messages");

    if (!conversation) {
      return res.status(400).json({ message: "Conversations not found" });
    }

    return res.status(200).json(conversation?.messages);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `get Message Error ${error.message}` });
  }
};



module.exports.clearChat = async (req, res) => {
  try {
    let sender = req.userId;
    let { receiver } = req.params;

    const conversation = await Conversation.findOne({
      participants: { $all: [sender, receiver] },
    });

    if (!conversation) {
      return res.status(404).json({
        message: "Conversation not found",
      });
    }

    await Message.deleteMany({
      _id: { $in: conversation.messages },
    });

    conversation.messages = [];
    await conversation.save();

    return res.status(200).json({
      message: "Chat cleared successfully",
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      message: "Server error",
    });
  }
};
