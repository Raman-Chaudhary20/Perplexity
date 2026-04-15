import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/database.js";
import http from "http";
import { initSocket } from "./src/sockets/server.socket.js";

const httpServer = http.createServer(app);
initSocket(httpServer);



   connectDB();
  // app.listen(3000, () => {
  //   console.log(`Server is running on port 3000`);
  // })

  httpServer.listen(3000, ()=>{
    console.log("Server is running on port 3000");
    
  })