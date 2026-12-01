import express from "express";
import cors from "cors";

const app = express();

app.use(cors({ optionsSuccessStatus: 200 }));

app.use(express.static("public"));

app.get("/", (_req, res) => {
  res.sendFile(import.meta.dirname + "/views/index.html");
});

// Do not change code above this line

app.get("/api{/:date}", (req, res) => {
  const { date } = req.params;

  let parsedDate;
  if (!date) {
    // Handles empty date.
    parsedDate = new Date();
  } else if (/^-?\d+$/.test(date)) {
    // Handles UNIX timestamp (negative or positive).
    parsedDate = new Date(Number(date));
  } else {
    // Handles any other value.
    parsedDate = new Date(date);
  }

  // Respond with error if no UNIX timestamp can be inferred from
  // the parsed date value.
  if (isNaN(parsedDate.getTime())) {
    return res.json({ error: "Invalid Date" });
  }

  res.json({
    unix: parsedDate.getTime(),
    utc: parsedDate.toUTCString(),
  });
});

// Do not change code below this line

const PORT = 8000;
const listener = app.listen(PORT, function () {
  console.log("Your app is listening on port " + listener.address().port);
});

