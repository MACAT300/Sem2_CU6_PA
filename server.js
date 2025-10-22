const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const port = 5123;

app.use(express.json());

// instruction: setup cors
app.use(cors());
// instruction: setup MongoDB Connection
async function connectToMongoDB() {
  try {
    // wait for the MongoDB to connect
    await mongoose.connect("mongodb://localhost:27017/exam");
    console.log("MongoDB is Connected");
  } catch (error) {
    console.log(error);
  }
}
// instruction: setup routes
connectToMongoDB();

const eventRouter = require("./routes/event");
app.use("/events", eventRouter);

const organizerRouter = require("./routes/organizer");
app.use("/organizers", organizerRouter);

const registrationRouter = require("./routes/registration");
app.use("/registrations", registrationRouter);

app.get("/", (req, res) => {
  res.send("Good luck with the exam!");
});

// Server listening
app.listen(port, () => console.log(`Server started on port ${port}`));
