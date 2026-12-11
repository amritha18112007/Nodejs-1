import chalk from 'chalk';
import {
    validateDate, isDepartureValid, isReturnValid, daysRemaining, tripDuration,
    formatDate, getDepartureDay, cancellationDeadline, reminderDate, estimatedExpense
} from './DateUtil.js';

const booking = {
    passenger: "Kavin",
    destination: "Singapore",
    bookingDate: "2026-11-30",
    departureDate: "2026-12-15",
    returnDate: "2026-12-20",
    departureTime: "10:30",
    dailyExpense: 2500
};

const status = (isValid) => isValid ? chalk.green.bold('True') : chalk.red.bold('False');

console.log(chalk.cyan.bold("\nTravel Booking and Date Calculator\n"));

const bookingValid = validateDate(booking.bookingDate);
const departureValid = validateDate(booking.departureDate);
const returnValid = validateDate(booking.returnDate);

console.log(chalk.white("Booking Date Valid:      "), status(bookingValid));
console.log(chalk.white("Departure Date Valid:    "), status(departureValid));
console.log(chalk.white("Return Date Valid:       "), status(returnValid));

const departureCheck = isDepartureValid(booking.bookingDate, booking.departureDate);
const returnCheck = isReturnValid(booking.departureDate, booking.returnDate);

console.log(chalk.white("Departure After Booking: "), status(departureCheck));
console.log(chalk.white("Return After Departure:  "), status(returnCheck));

console.log(chalk.cyan.bold("TRAVEL ITINERARY"));

console.log(chalk.gray("Passenger:             "), chalk.white.bold(booking.passenger));
console.log(chalk.gray("Destination:           "), chalk.magenta.bold(booking.destination));
console.log(chalk.gray("Booking Date:          "), chalk.white(formatDate(booking.bookingDate)));
console.log(chalk.gray("Departure Date:        "), chalk.white(formatDate(booking.departureDate)));
console.log(chalk.gray("Return Date:           "), chalk.white(formatDate(booking.returnDate)));


if (bookingValid && departureValid && returnValid && departureCheck && returnCheck) {

    const remaining = daysRemaining(booking.bookingDate, booking.departureDate);
    const duration = tripDuration(booking.departureDate, booking.returnDate);
    const expense = estimatedExpense(duration, booking.dailyExpense);
    console.log(chalk.gray("Departure Time:        "), chalk.white(booking.departureTime));
    console.log(chalk.gray("Days Remaining:        "), chalk.cyan.bold(`${remaining} days`));
    console.log(chalk.gray("Trip Duration:         "), chalk.cyan.bold(`${duration} days`));
    console.log(chalk.gray("Journey Begins On:     "), chalk.blue.bold(getDepartureDay(booking.departureDate)));
    console.log(chalk.gray("Cancellation Deadline: "), chalk.yellow(cancellationDeadline(booking.departureDate)));
    console.log(chalk.gray("Reminder Date:         "), chalk.yellow(reminderDate(booking.departureDate)));
    console.log(chalk.gray("Estimated Expense:     "), chalk.green.bold(`₹${expense.toLocaleString('en-IN')}`));
}

if (bookingValid && departureValid && returnValid && departureCheck && returnCheck) {
    console.log(chalk.bgGreen.black.bold("TRAVEL BOOKING SUCCESSFUL! \n"));
} else {
    console.log(chalk.bgRed.white.bold(" INVALID TRAVEL BOOKING! \n"));
}