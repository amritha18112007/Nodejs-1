import chalk from 'chalk';
import { createBooking, verifyUniqueBookings } from './Utils.js';

const bookings = [
    createBooking("Arun", "Interstellar", 2),
    createBooking("Kavin", "Inception", 3),
    createBooking("Priya", "Avatar", 2),
    createBooking("Meera", "The Dark Knight", 1)
];

console.log(chalk.cyan.bold("\n========== MOVIE TICKET BOOKINGS ==========\n"));

bookings.forEach((booking, index) => {
    console.log(chalk.yellow.bold(`Booking ${index + 1}\n`));
    console.log(chalk.green("Booking ID    : ") + booking.bookingId);
    console.log(chalk.green("Customer Name : ") + booking.customerName);
    console.log(chalk.green("Movie         : ") + booking.movie);
    console.log(chalk.green("Seats         : ") + booking.seats);
    console.log(chalk.gray("------------------------------------------\n"));
});
const isUnique = verifyUniqueBookings(bookings);
console.log(isUnique ? chalk.green.bold("\nAll booking IDs are unique!\n")
    : chalk.red.bold("\nDuplicate booking IDs found!\n"));
