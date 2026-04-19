import { Router } from "express";
import { authUser } from "../middlewares/auth.middleware.js";
import {
  deleteChats,
  getChats,
  getMessages,
  sendMessage,
} from "../controllers/chat.controller.js";

const chatRouter = Router();

chatRouter.post("/message", authUser, sendMessage);
chatRouter.get("/", authUser, getChats);
chatRouter.get("/:chatId/messages", authUser, getMessages);
chatRouter.delete("/:chatId", authUser, deleteChats);

export default chatRouter;
