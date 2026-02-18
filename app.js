if(process.env.NODE_ENV != "production"){
    require('dotenv').config()
}

const express = require("express");
const app = express();
const mongoose = require('mongoose');
const listing = require("./models/listing.js");
const review = require("./models/review");
const path = require("path");
const methodOveride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync =require("./utils/wrapAsync.js");
const ExpressError =require("./utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("./Schema.js")
const listingRouter = require("./routes/listing.js")
const reviewRouter = require("./routes/review.js")
const userRouter = require("./routes/user.js")
const session = require("express-session");
const MongoStore = require('connect-mongo').default;
const flash = require("connect-flash")
const passport = require("passport")
const LocalStrategy = require("passport-local")
const user = require("./models/user.js")
 
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }))
app.use(express.urlencoded({ extended: true }));
app.use(methodOveride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")))

const db_url = process.env.ATLAS_URL;

const store = MongoStore.create({
    mongoUrl: db_url,
    crypto :{
        secret :"mySupersecretecode",
    },
    touchAfter: 24*36000 //24hrs
 })

 store.on("error",()=>{
    console.log("Error in mongo session store ",err)
 })

const sessionOptions ={
    store: store,
    secret : "mySupersecretecode",
    resave : false,
    saveUninitialized : true,
    cookie : {
        expires : Date.now() + 1000*60*60*24*3,    //date.now milliseconds
        maxAge : 1000*60*60*24*3,
        httpOnly : true
    }
}


app.use(session(sessionOptions));
app.use(flash())

app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(user.authenticate()))

passport.serializeUser(user.serializeUser());          //store
passport.deserializeUser(user.deserializeUser());      //remove data




main().then(() => { console.log("DB Connected ") }).catch(err => console.log(err));

async function main() {
    // await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
    await mongoose.connect(db_url);
}

app.use((req,res,next)=>{
    res.locals.success = req.flash("success")
    res.locals.error = req.flash("error")
    res.locals.currUser = req.user;
    next()
})



app.use("/listing",listingRouter)
app.use("/listing/:id/reviews",reviewRouter)
app.use("/",userRouter)



app.use((err, req, res, next) => {
    let{statusCode=404, message="something is wrong"}=err;
    console.log(err);
    res.status(statusCode).render("error.ejs", {message});
})



app.listen(8080, () => {
    console.log("listening on 8080");
})