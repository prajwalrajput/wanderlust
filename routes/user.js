const express = require("express")
const router = express.Router({mergeParams:true})
const user = require("../models/user")
const wrapAsync = require("../utils/wrapAsync")
const passport = require("passport")
const {saveRedirectUrl} = require("../middleware.js")
const userController = require("../controllers/user.js")

router.route("/signup")
.get( userController.renderSignupPage )
.post( wrapAsync(userController.signupUser))

router.route("/login")
.get( userController.renderLoginPage)
.post(saveRedirectUrl, passport.authenticate("local",{ failureRedirect : '/login', failureFlash: true}), userController.loginUser )

router.get("/logout", userController.logoutUser)

// router.get("/signup", userController.renderSignupPage )

// router.post("/signup", wrapAsync(userController.signupUser))

// router.get("/login", userController.renderLoginPage)

// router.post("/login",saveRedirectUrl, passport.authenticate("local",{ failureRedirect : '/login', failureFlash: true}), userController.loginUser )

// router.get("/logout", userController.logoutUser)

module.exports = router;