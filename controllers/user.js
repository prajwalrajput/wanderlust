const user = require("../models/user")

module.exports.renderSignupPage = (req,res)=>{
    res.render("users/signup.ejs")
}

module.exports.signupUser = async(req,res)=>{
    try{
        let {username, email, password}= req.body;
        const newUser = new user({email,username})
        const registeredUser = await user.register(newUser, password)
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err)
            }
            req.flash("success","Welcome to wanderlst")
            res.redirect("/listing")
        })   
    }catch(e){
        req.flash("error", e.message)
        res.redirect("/signup")
    }
}

module.exports.renderLoginPage = (req,res)=>{
    res.render("users/login.ejs")
}

module.exports.loginUser = async(req,res)=>{
    req.flash("success", "Welcome to wanderlust ! You are logged in!")
    res.redirect(res.locals.redirectUrl || "/listing")
}

module.exports.logoutUser = (req,res, next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success", "You are logged out !")
        res.redirect("/listing")
    })
}