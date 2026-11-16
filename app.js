require('dotenv').config();

const express = require("express");
const path = require("path");

const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));

app.use("/",indexRouter);

app.use((req,res) => {
    res.status(404).send("Page not found");
}) 

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})