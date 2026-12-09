
import { v4 as uuidv4 } from 'uuid';

export function generateBookingId() {
    return uuidv4();
}

export function createBooking(customerName, movie, seats) {
    return {
        bookingId: generateBookingId(),
        customerName: customerName,
        movie: movie,
        seats: seats
    };
}

export function verifyUniqueBookings(bookings) {
    const ids = bookings.map(booking => booking.bookingId);
    return new Set(ids).size === ids.length;
}
