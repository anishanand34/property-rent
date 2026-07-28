const Booking = require('../models/Booking');

// Books a place
exports.createBookings = async (req, res) => {
  try {
    const userData = req.user;
    const { place, checkIn, checkOut, numOfGuests, name, phone, price } =
      req.body;

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Check if the requested dates overlap with any existing booking for this place
    const conflictingBooking = await Booking.findOne({
      place,
      checkIn: { $lt: checkOutDate },
      checkOut: { $gt: checkInDate },
    });

    if (conflictingBooking) {
      return res.status(409).json({
        message:
          'This place is already booked for the selected dates. Please choose different dates.',
      });
    }

    const booking = await Booking.create({
      user: userData.id,
      place,
      checkIn: checkInDate,
      checkOut: checkOutDate,
      numOfGuests,
      name,
      phone,
      price,
    });

    res.status(200).json({
      booking,
    });
  } catch (err) {
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};


// Returns booked date ranges for a place (public — no login required)
exports.getBookedDatesForPlace = async (req, res) => {
  try {
    const { placeId } = req.params;
    const bookings = await Booking.find({ place: placeId }).select(
      'checkIn checkOut -_id',
    );
    res.status(200).json({ bookedDates: bookings });
  } catch (err) {
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};

// Returns user specific bookings
exports.getBookings = async (req, res) => {
  try {
    const userData = req.user;
    if (!userData) {
      return res
        .status(401)
        .json({ error: 'You are not authorized to access this page!' });
    }

    const booking = await Booking.find({ user: userData.id }).populate('place')

    res
      .status(200).json({ booking, success: true })


  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: 'Internal server error',
      error: err,
    });
  }
};