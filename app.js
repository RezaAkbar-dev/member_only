require('dotenv').config();

if (!process.env.SESSION_SECRET) {
    throw new Error("SESSION_SECRET is required.");
}

const session = require("express-session")
const PgSession = require("connect-pg-simple")(session);
const cookieParser = require("cookie-parser");

const pool = require("./db/pool");
const passport = require("./config/passport");

const express = require("express");
const path = require("path");
const authRouter = require("./routes/authRouter");
const membershipRouter = require("./routes/membershipRouter");
const messageRouter = require("./routes/messageRouter");
const messageApiRouter = require("./routes/api/v1/messageApiRouter");
const authApiRouter = require("./routes/api/v1/authApiRouter");
const methodOverride = require("method-override");

const indexRouter = require("./routes/indexRouter");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));

// PostgreSQL Session Store
const sessionStore = new PgSession({
    pool:pool,
    createTableIfMissing: true
});

// sessionStore.on('error', (err) => {
//     console.error('Session Store Error:', err);
// });

// Session middleware
app.use(
    session({
        store: sessionStore,
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 1000 * 60 * 60 * 24,
        }
    })
)

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
    res.locals.currentUser = req.user || null;
    next();
})

// app.use((req, res, next) => {
//     req.session.testSession = "Session is working";
//     next();
// });

app.use("/",indexRouter);
app.use("/",authRouter);
app.use("/", membershipRouter);
app.use("/messages", messageRouter);
app.use("/api/v1/messages", messageApiRouter);
app.use("/api/v1/auth", authApiRouter);

app.use((req,res) => {
    res.status(404).send("Page not found");
}) 

app.use((error, req, res, next) => {
    console.log(error);

    if (res.headersSent) {
        return next(error);
    }

    res.status(500).send("Terjadi kesalahan pada server.");
})

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})