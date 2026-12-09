
import dayjs from 'dayjs';

export function validateDate(date) {
    return dayjs(date).isValid();
}
export function isDepartureValid(bookingDate, departureDate) {
    return dayjs(departureDate).isAfter(dayjs(bookingDate), 'day');
}
export function isReturnValid(departureDate, returnDate) {
    return dayjs(returnDate).isAfter(dayjs(departureDate), 'day');
}
export function daysRemaining(bookingDate, departureDate) {
    return dayjs(departureDate).diff(dayjs(bookingDate), 'day');
}
export function tripDuration(departureDate, returnDate) {
    return dayjs(returnDate).diff(dayjs(departureDate), 'day');
}
export function formatDate(date) {
    return dayjs(date).format('DD MMMM YYYY');
}
export function getDepartureDay(date) {
    return dayjs(date).format('dddd');
}
export function cancellationDeadline(departureDate) {
    return dayjs(departureDate).subtract(48, 'hour').format('DD MMMM YYYY HH:mm');
}
export function reminderDate(departureDate) {
    return dayjs(departureDate).subtract(3, 'day').format('DD MMMM YYYY');
}

export function estimatedExpense(duration, dailyExpense) {
    return duration * dailyExpense;
}
