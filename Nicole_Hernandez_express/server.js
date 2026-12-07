require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const port = process.env.PORT || 3000;
const client = new MongoClient(process.env.MONGODB_URI);
const events = client.db("campus_event_planner").collection("events");

app.get("/api", async (req, res) => {
  try {
    const eventList = await events.find({}).sort({ date: 1 }).toArray();
    res.json(eventList);
  } catch (error) {
    console.error("Could not load events:", error.message);
    res.status(500).json({ error: "Could not load campus events." });
  }
});

app.patch("/api/events/:id", async (req, res) => {
  const { id } = req.params;
  const attending = req.body?.attending;

  if (!/^[a-fA-F0-9]{24}$/.test(id)) {
    return res.status(400).json({ error: "Invalid event ID." });
  }

  if (typeof attending !== "boolean") {
    return res.status(400).json({ error: "Attending must be true or false." });
  }

  try {
    const result = await events.updateOne(
      { _id: new ObjectId(id) },
      { $set: { attending } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Event not found." });
    }

    return res.json({ _id: id, attending });
  } catch (error) {
    console.error("Could not update attendance:", error.message);
    return res.status(500).json({ error: "Could not update attendance." });
  }
});

async function start() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    process.exitCode = 1;
  }
}

start();