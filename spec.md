# MTS Enterprises - Corporate Cab & Transport Website

## Current State
New project. Empty backend and frontend scaffolding only.

## Requested Changes (Diff)

### Add
- Full multi-page React website (8 pages) for MTS Enterprises corporate transport company
- React Router for client-side navigation between pages
- Backend: contact/inquiry form submission storage (corporate tie-up inquiries, general contacts)
- Backend: booking request storage

### Modify
- Frontend App.tsx to support multi-page routing

### Remove
- Default scaffold content

## Implementation Plan

### Pages
1. **Home** - Hero banner, intro to Ketan Tour & Travels + MTS Enterprises, key highlights (24/7, GPS, experienced drivers, monthly billing), CTA buttons
2. **About Us** - Company intro for both firms, mission & vision
3. **Services** - 7 services: Corporate Cab, Airport Pickup/Drop, Staff Transportation, Monthly Contract Cabs, Outstation Travel, Shuttle Services, VIP/Business Travel
4. **Fleet** - Vehicle cards: Sedan, SUV, Traveller Van, Luxury Car, 17/26/32 Seater Buses — each with photo, capacity, AC/Non-AC, booking button
5. **Corporate Tie-Up** - Inquiry form (Company Name, HR Name, Email, Contact, Monthly Requirements, Pickup Locations) + Why Choose Us section
6. **Our Clients** - Logo grid: Pepsico, JBM, RMP, Bright Source, TS Technocrats, Agarwal Metals
7. **Gallery** - Grid of cab/van/transport images
8. **Contact Us** - Ketan Tour & Travels: ketantourtravels055@gmail.com, 9053122767; contact form

### Backend APIs
- `submitCorporateInquiry(data)` - store corporate tie-up form submissions
- `submitContactMessage(data)` - store contact form submissions
- `submitBookingRequest(data)` - store booking requests
- `getInquiries()` - admin view of submissions

### Frontend Components
- Shared Navbar with logo + navigation links
- Shared Footer with contact info
- Hero component with background image/gradient
- Service cards, fleet cards, client logo grid, gallery grid
- Forms with validation
