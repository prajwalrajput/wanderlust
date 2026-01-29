const listing = require("../models/listing.js");
const review = require("../models/review.js");



module.exports.createReview = async(req,res)=>{
    let reviewListing = await listing.findById(req.params.id);
    let newReview = new review(req.body.review);
    newReview.author = req.user._id;
    reviewListing.reviews.push(newReview);
    await newReview.save();
    await reviewListing.save();
    req.flash("success", "New review created !")
    res.redirect(`/listing/${reviewListing._id}`)
}

module.exports.destroyReview = async(req,res)=>{
    let {id, reviewId}=req.params;
    await listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
    await review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted !")
    res.redirect(`/listing/${id}`)
}
