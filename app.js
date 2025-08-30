import express from "express";
import bodyParser from "body-parser";
import session from "express-session";
import passport from "passport";
import signupRoute from './routes/signupRoute.js';
import loginRoute from './routes/loginRoute.js';

const app = express();
const port = 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.use(session({ secret: "SECRET", resave: false, saveUninitialized: true }));
app.use(passport.initialize());
app.use(passport.session());

app.get('/', (req, res) => res.render('login'));
app.use('/signup', signupRoute);
app.use('/login', loginRoute);

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
