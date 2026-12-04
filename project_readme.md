# Smile Dental Clinic

A clean and simple web application for a dental clinic built using **HTML5**, **CSS3**, and **JavaScript**. It allows patients to explore the clinic, view available doctors, book an appointment, and review their details before confirming or canceling.

## Features

- **Landing Page (`index.html`):** Introduces the clinic, showcases available doctors along with their specialties and schedules, and provides a direct call-to-action to book an appointment.
- **Appointment Booking (`booking.html`):** An interactive form where patients can enter their name and phone number, select a doctor, and choose an available date and time slot with built-in input validation.
- **Booking Confirmation (`confirm.html`):** Displays a summary of the entered appointment details using `localStorage` so the patient can review everything before clicking **Confirm Booking** or **Cancel Booking**.
- **Responsive & Clean Design (`style.css`):** Simple, consistent styling using Flexbox and clean color palettes.

## Project Structure

```text
├── index.html      # Main landing page
├── booking.html    # Appointment booking form page
├── confirm.html    # Booking review, confirmation, and cancellation page
├── style.css       # Shared stylesheet for all pages
├── script.js       # JavaScript logic for saving, displaying, and confirming bookings
└── README.md       # Project documentation
```

## How to Run

1. Clone or download this repository to your local machine.
2. Make sure all files (`index.html`, `booking.html`, `confirm.html`, `style.css`, and `script.js`) are in the same folder.
3. Open `index.html` in any modern web browser.

## Technologies Used

- **HTML5** (Semantic elements and form validation)
- **CSS3** (Flexbox layout and responsive styling)
- **JavaScript** (DOM manipulation and `localStorage`)