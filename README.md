# AirBNB Listings Display

A responsive web application that displays AirBNB listings using JavaScript, DOM manipulation, and AJAX (fetch/await).

## Live Demo

**GitHub Pages:** https://github.com/Jinam-Shah/Airbnb-Listings

## Project Overview

This project loads and displays the first 50 AirBNB listings from a JSON file. The application uses Bootstrap 5 for styling and follows a modular JavaScript pattern as demonstrated in class.

## Features

### Required Features
- Loads first 50 listings from JSON file using fetch and await
- Displays listing name
- Displays listing description
- Displays amenities (up to 5, with count of additional amenities)
- Displays host name and photo
- Displays price per night
- Displays listing thumbnail image

### Additional Features
- **Search Functionality**: Real-time filtering by name, description, or host name
- **Sort Options**: Sort listings by:
  - Price: Low to High
  - Price: High to Low
  - Name: A-Z
  - Rating: High to Low
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Colorful gradient backgrounds and smooth animations

## Technologies Used

- HTML5
- CSS3 (with Bootstrap 5)
- JavaScript (ES6+)
- Fetch API with async/await
- DOM Manipulation
- Bootstrap 5.3.2

## Project Structure
```
airbnb-listings/
├── index.html          # Main HTML file with Bootstrap
├── style.css           # Custom styling
├── script.js           # JavaScript with MainModule pattern
├── airbnb_listings.json # JSON data file (50 listings)
└── README.md          # This file
```

## How It Works

### Module Pattern
The application uses a `MainModule` pattern as demonstrated in class:
- `getListingCode(listing)`: Generates HTML for a single listing card
- `redraw(listings)`: Updates the DOM with listing cards
- `loadData()`: Fetches JSON data and initializes the app

### Search Feature
The search input filters listings in real-time across three fields:
- Listing name
- Description
- Host name

### Sort Feature
The dropdown menu allows sorting by:
- Price (ascending or descending)
- Name (alphabetically)
- Rating (highest first)

## Code Structure

### MainModule Function
```javascript
function MainModule(listingsID = "#listings") {
  // Private variables and functions
  let allListings = [];
  let filteredListings = [];
  
  // Public interface
  return {
    redraw: redraw,
    loadData: loadData
  };
}
```

### Data Loading
```javascript
async function loadData() {
  const res = await fetch("./airbnb_listings.json");
  const listings = await res.json();
  allListings = listings.slice(0, 50);
  // ... setup and display
}
```

## Customization

### Change Number of Listings
In `script.js`, modify:
```javascript
allListings = listings.slice(0, 50); // Change 50 to desired number
```

### Modify Amenities Display
In `getListingCode()`, adjust:
```javascript
amenities.slice(0, 5) // Change 5 to show more/fewer amenities
```

## Author

Your Name
- GitHub: [@Jinam-Shah](https://github.com/Jinam-Shah)
