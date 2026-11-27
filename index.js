const express = require("express");
const dotenv = require("dotenv"); //with in a file we can use the env variables
const cors = require("cors"); //to take requests from different origins 
const mongoose = require("mongoose");//to connect to the database with mongoDB
const bodyParser = require("body-parser"); // data read and write in json format
const http = require("http"); // our server
const { Server } = require("socket.io");
const mainRouter = require("./routes/main.router");

const yargs = require("yargs");
const { hideBin } = require("yargs/helpers");

const { initRepo } = require("./controllers/init");
const { addRepo } = require("./controllers/add");
const { commitRepo } = require("./controllers/commit");
const { pushRepo } = require("./controllers/push");
const { pullRepo } = require("./controllers/pull");
const { revertRepo } = require("./controllers/revert");

dotenv.config(); //to use the env variables in the file

yargs(hideBin(process.argv))
.command("start","Starts a new server",{},startServer)
//init
.command("init","Initalisise a new repository",{},initRepo)
//add
.command("add <filePath>","Add a file to a repository",(yargs)=>{yargs.positional("filePath",{
  describe: "file to add to the staging area",
  type : "string",
});
},(argv)=>{ //add argument to the file
  addRepo(argv.filePath);
})
//commit
.command("commit <message>","commit the staged file",(yargs)=>{yargs.positional("message",{
  describe: "commit message",
  type : "string",
})},(argv)=>{ //add argument to the 
  commitRepo(argv.message);
})
//push
.command("push","push commit to S3",{},pushRepo)
//pull
.command("pull","pull commit to S3",{},pullRepo)
//revert
.command("revert <commitID>","Revert to a spacific commit",(yargs)=>{yargs.positional("message",{
  describe: "commit message",
  type : "string",
})},(argv) => {
  revertRepo(argv.commitID);
})
.demandCommand(1, "you need atleast one command").help().argv;

function startServer() {
  const app = express();
  const port = process.env.PORT || 3000;

  app.use(bodyParser.json());
  app.use(express.json());

  const mongoURI = process.env.MONGODB_URI;

  mongoose
    .connect(mongoURI)
    .then(() => console.log("MongoDB connected!"))
    .catch((err) => console.error("Unable to connect : ", err));

  app.use(cors({ origin: "*" }));

  app.use("/", mainRouter);

  let user = "test";
  const httpServer = http.createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    socket.on("joinRoom", (userID) => {
      user = userID;
      console.log("=====");
      console.log(user);
      console.log("=====");
      socket.join(userID);
    });
  });

  const db = mongoose.connection;

  db.once("open", async () => {
    console.log("CRUD operations called");
    // CRUD operations
  });

  httpServer.listen(port, () => {
    console.log(`Server is running on PORT ${port}`);
  });
}