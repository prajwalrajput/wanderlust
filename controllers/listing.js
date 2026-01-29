const listing = require("../models/listing.js");
const review = require("../models/review.js");

module.exports.index = async (req, res) => {
    const allListing = await listing.find({})
    res.render("listing/index.ejs", { allListing });
}

module.exports.renderNewForm = (req, res) => {
    res.render("listing/new.ejs")
}

module.exports.showListing = async (req, res) => {  
    let { id } = req.params;
    const singleListing = await listing.findById(id).populate({path: "reviews", populate:{path: "author"},}).populate("owner");
    if(!singleListing){
        req.flash("error","Listing you requested for does not exist !" )
        return res.redirect("/listing")
    }
    res.render("listing/show.ejs", { singleListing })
}


module.exports.createListing = async (req, res, next) => {
    let { title, description, url, price, location, country } = req.body;
    let datalist = {
        title: title,
        description: description,
        image: {
            filename: "listingimage",
            url: url
        }, price: price,
        location: location,
        country: country,
    };
    datalist.owner = req.user._id
    await listing.create(datalist);
    req.flash("success", "New listing created !")
    res.redirect("/listing")
}


module.exports.renderEditForm = async (req, res) => {
    let { id } = req.params;
    const prev = await listing.findById(id);
    if(!prev){
        req.flash("error","Listing you requested for does not exist !" )
        return res.redirect("/listing")
    }
    res.render("listing/update.ejs", { prev });
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    
    let { title, description, url, price, location, country } = req.body;
    let datalist = {
        title: title,
        description: description,
        image: {
            filename: "listingimage",
            url: url
        }, price: price,
        location: location,
        country: country,
    };
    await listing.updateOne({ _id: id }, datalist);
    req.flash("success", "Listing updated !")
    res.redirect(`/listing/${id}`);
}

module.exports.destroyListing = async (req, res) => {
    let { id } = req.params;
    const deletedListing = await listing.findByIdAndDelete(id);
    if (deletedListing) {
        await review.deleteMany({ _id: { $in: deletedListing.reviews } });
    }
    req.flash("success", "Listing deleted !")
    res.redirect("/listing");
}