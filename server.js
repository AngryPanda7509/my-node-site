const express = require('express')
 
const app = express()
const path = require('path');
const PORT = 3000
const nodemailer = require('nodemailer');
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "renctestudent@gmail.com",
    pass: "qvkutajqvkfrmjkf"
  }
});
app.post("/send", async (req, res) => {
  const { name, email, subject, message } = req.body;

  try {
    await transporter.sendMail({
      from: "crtrsull@gmail.com", // must match your Gmail
      to: "youremail@gmail.com",   // where you receive messages
      subject: `Form: ${subject}`,
      text: `
        Name: ${name}
        Email: ${email}
        Subject: ${subject}
        Message: ${message}
      `
    });
    res.send("<h2>Email sent successfully!</h2><a href='/'>Go back</a>");
  } catch (error) {
    console.error(error);
    res.send("<h2>Error sending email</h2><a href='/'>Try again</a>");
  }
});
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html')
})

app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/public/about.html')
})

app.get('/contact', (req, res) => {
  res.sendFile(__dirname + '/public/contact.html')
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})
app.get('/game1', (req, res) => {
    res.send("<h1>Game 1</h1>")
})

app.get('/game2', (req, res) => {
    res.send("<h1>Game 2</h1>")
})

app.get('/game3', (req, res) => {
    res.send("<h1>Game 3</h1>")
})

app.get('/game4', (req, res) => {
    res.send("<h1>Game 4</h1>")
})
