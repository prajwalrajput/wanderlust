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
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })



router.route("/")
.get( wrapAsync(listingControllers.index))
.post( isLoggedIn, upload.single('image'), validateListing, wrapAsync(listingControllers.createListing));



//new route
router.get("/new",isLoggedIn, listingControllers.renderNewForm)

router.route("/:id")
.get( wrapAsync(listingControllers.showListing))
.put(isLoggedIn,isOwner, upload.single('image'), validateListing, wrapAsync(listingControllers.updateListing ))
.delete(isLoggedIn,isOwner, wrapAsync(listingControllers.destroyListing));





//listing update form route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingControllers.renderEditForm))




module.exports = router;



