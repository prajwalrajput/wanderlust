const express = require("express")
const router = express.Router()
const wrapAsync = require("../utils/wrapAsync.js");
const listing = require("../models/listing.js");
const review = require("../models/review.js");
const validateListing = require("../utils/validateListing.js")
const {isLoggedIn,isOwner} = require("../middleware.js");
const { populate } = require("../models/user.js");
const listingControllers = require("../controllers/listing.js")

const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })


router.route("/")
.get( wrapAsync(listingControllers.index))
//.post( isLoggedIn, validateListing, wrapAsync(listingControllers.createListing));
.post(upload.single('listing[image]'),(req,res)=>{
    res.send(req.file)
})


//new route
router.get("/new",isLoggedIn, listingControllers.renderNewForm)

router.route("/:id")
.get( wrapAsync(listingControllers.showListing))
.put(isLoggedIn,isOwner,validateListing, wrapAsync(listingControllers.updateListing ))
.delete(isLoggedIn,isOwner, wrapAsync(listingControllers.destroyListing));





//listing update form route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingControllers.renderEditForm))




module.exports = router;



