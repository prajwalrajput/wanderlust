const listing = require("./models/listing")
const review = require("./models/review")


module.exports.isLoggedIn = (req,res,next)=>{
    
    if(!req.isAuthenticated()){
        //console.log(req.path,"..",req.originalUrl)
        req.session.redirectUrl = req.originalUrl;
        
        req.flash("error", "You must be logged in to create listing")
        return res.redirect("/login")
    }
    next();
}

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl  = req.session.redirectUrl
    }
    next()
}

module.exports.isOwner = async(req,res,next)=>{
    let { id } = req.params;
    let singleListing = await listing.findById(id)
    if(!singleListing.owner.equals(req.user._id)){
        req.flash("error", "You are not the owner of listing")
        return res.redirect(`/listing/${id}/show`);
    }
    next();
}

module.exports.isReviewAuthor = async(req,res,next)=>{
    let { id,reviewId } = req.params;
    let singleReview = await review.findById(reviewId)
    if(!singleReview.author.equals(req.user._id)){
        req.flash("error", "You did not create this review")
        return res.redirect(`/listing/${id}/show`);
    }
    next();
}