const express = require('express');
const router = express.Router();
const { isLoggedIn } = require('../middlewares/user');

const {
  createBookings,
  getBookings,
  getBookedDatesForPlace,
} = require('../controllers/bookingController');

router.route('/').get(isLoggedIn, getBookings).post(isLoggedIn, createBookings);
router.route('/place/:placeId').get(getBookedDatesForPlace);

module.exports = router;
