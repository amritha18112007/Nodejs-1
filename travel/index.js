import {
    validateDate, isDepartureValid, isReturnValid, daysRemaining, tripDuration,
    formatDate, getDepartureDay, cancellationDeadline, reminderDate, estimatedExpense
}
    from './DateUtil.js';

const booking = {
    passenger: "Kavin",
    destination: "Singapore",
    bookingDate: "2026-11-30",
    departureDate: "2026-12-15",
    returnDate: "2026-12-20",
    departureTime: "10:30",
    dailyExpense: 2500
};

const bookingValid = validateDate(booking.bookingDate);
const departureValid = validateDate(booking.departureDate);
const returnValid = validateDate(booking.returnDate);

console.log("Booking Date Valid:", bookingValid + "\n");
console.log("Departure Date Valid:", departureValid + "\n");
console.log("Return Date Valid:", returnValid + "\n");

const departureCheck = isDepartureValid(booking.bookingDate, booking.departureDate);

const returnCheck = isReturnValid(booking.departureDate, booking.returnDate);

console.log("Departure After Booking:", departureCheck + "\n");
console.log("Return After Departure:", returnCheck + "\n");

const remaining = daysRemaining(booking.bookingDate, booking.departureDate);

const duration = tripDuration(booking.departureDate, booking.returnDate);

const expense = estimatedExpense(duration, booking.dailyExpense);

console.log("\n========== TRAVEL ITINERARY ==========\n");
console.log("Passenger:", booking.passenger + "\n");
console.log("Destination:", booking.destination + "\n");
console.log("Booking Date:", formatDate(booking.bookingDate) + "\n");
console.log("Departure Date:", formatDate(booking.departureDate) + "\n");
console.log("Return Date:", formatDate(booking.returnDate) + "\n");
console.log("Departure Time:", booking.departureTime + "\n");
console.log("Days Remaining:", remaining + "\n");
console.log("Trip Duration:", duration, "days" + "\n");
console.log("Journey Begins On:", getDepartureDay(booking.departureDate) + "\n");
console.log("Cancellation Deadline:", cancellationDeadline(booking.departureDate) + "\n");
console.log("Reminder Date:", reminderDate(booking.departureDate) + "\n");
console.log("Estimated Expense: ₹" + expense);

if (bookingValid && departureValid && returnValid && departureCheck && returnCheck)
    console.log("\nTravel Booking Successful!");
else
    console.log("\nInvalid Travel Booking!");
