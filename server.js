const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// Serving  the HTML form
app.get("/", (req, res) => {
  fs.readFile("protectaccess.html", "utf8", (err, data) => {
    if (err) return res.send("Error loading form.");
    res.send(data);
  });
});

// Handling the form submission
app.post("/protectaccess", (req, res) => {
  const { name, pw, IDnumber } = req.body;

  // Validating rules
  const nameValid = name.trim() !== "" && !/^\d+$/.test(name.trim());
  const pwValid = pw.length >= 10 && /[a-zA-Z]/.test(pw) && /\d/.test(pw);
  const idValid = /^(\d{12}|(\d{3}[- ]\d{3}[- ]\d{3}[- ]\d{3}))$/.test(IDnumber.trim());

  let heading, color;

  if (nameValid && pwValid && idValid) {
    heading = "Successful";
    color = "green";
  } else {
    heading = "Access Denied! Invalid Data";
    color = "red";
  }

  // Masking  password with *
  const maskedPw = "*".repeat(pw.length);

  // Clean ID (remove dashes, spaces, dots)
  const cleanID = IDnumber.replace(/[-. ]/g, "");

  // Output string
  const output = `${name}, ${maskedPw}, ${cleanID}`;

  // Saving to file
  fs.writeFileSync("accessresults.txt", output);

  // Displaying results
  res.send(`
    <h1 style="color:${color}">${heading}</h1>
    <p>${output}</p>
  `);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
