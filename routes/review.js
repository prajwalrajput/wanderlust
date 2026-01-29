const express = require("express")
const router = express.Router({mergeParams:true})
const wrapAsync = require("../utils/wrapAsync.js");
const listing = require("../models/listing.js");
const review = require("../models/review.js");
const validateReview = require("../utils/validateReview.js")
const {isLoggedIn, isReviewAuthor} = require("../middleware.js")
const reviewController = require("../controllers/review.js")

//post review routr
router.post("/",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));

//delete route for review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, reviewController.destroyReview)

module.exports =router