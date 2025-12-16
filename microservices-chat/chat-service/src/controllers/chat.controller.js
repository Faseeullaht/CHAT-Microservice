const Message = require("../models/message.model");

exports.saveMessage = async (userId, text) => {
  const msg = await Message.create({
    userId,
    message: text,
  });

  return {
    userId: msg.userId,
    message: msg.message,
    createdAt: msg.createdAt,
  };
};
