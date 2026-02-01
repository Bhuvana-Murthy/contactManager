const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

const port = 3000;

const contactsList = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@gmail.com",
    phone: "123-456-7890",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@gmail.com ",
    phone: "987-654-3210",
  },
];

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/contacts", (req, res) => {
  res.json(contactsList);
});

app.listen(port, () => {
  console.log(`Contact Manager app listening at http://localhost:${port}`);
});
