export interface BookingEnquiry {
  fullName: string;
  contactNumber: string;
  eventType: string;
  eventDate: string;
  eventVenue: string;
  message: string;
}

const BOOKING_WHATSAPP_NUMBER = "917709321788";

export function buildBookingWhatsAppUrl(enquiry: BookingEnquiry) {
  const message = [
    "Booking enquiry for Sachin Dattatray Chavan",
    "",
    `Full Name: ${enquiry.fullName}`,
    `Contact Number: ${enquiry.contactNumber}`,
    `Event Type: ${enquiry.eventType}`,
    `Event Date: ${enquiry.eventDate}`,
    `Event Venue: ${enquiry.eventVenue}`,
    `Message: ${enquiry.message || "Not provided"}`,
  ].join("\n");

  return `https://wa.me/${BOOKING_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}