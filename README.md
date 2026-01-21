# AirBNB Listings Display

A responsive web application that displays AirBNB listings using JavaScript, DOM manipulation, and AJAX (fetch/await).

## Live Demo

**GitHub Pages:** https://yourusername.github.io/airbnb-listings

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

### Creative Addition
**Rating Display System**: Each listing shows its review score (0-5.0) in a gold badge. This rating is extracted from the `review_scores_rating` field in the JSON data, making it easy for users to identify highly-rated properties at a glance.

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

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (due to CORS restrictions with fetch)

### Installation

1. Clone this repository:
```bash
git clone https://github.com/yourusername/airbnb-listings.git
cd airbnb-listings
```

2. Place your `airbnb_listings.json` file in the root directory

3. Start a local server:

**Option 1 - Python 3:**
```bash
python -m http.server 8000
```

**Option 2 - Node.js (with http-server):**
```bash
npx http-server
```

**Option 3 - VS Code:**
Use the "Live Server" extension

4. Open your browser and navigate to:
```
http://localhost:8000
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

## Assignment Requirements Checklist

- ✓ Loads 50 listings from JSON file
- ✓ Uses JavaScript fetch with async/await
- ✓ Displays listing name
- ✓ Displays description
- ✓ Displays amenities
- ✓ Displays host name and photo
- ✓ Displays price
- ✓ Displays thumbnail image
- ✓ Has creative addition (rating display system)
- ✓ Uses modular code pattern from class
- ✓ Includes meaningful README with deployment link
- ✓ Deployed to GitHub Pages

## Deployment

### GitHub Pages Setup

1. Push your code to GitHub:
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

2. Go to repository Settings > Pages
3. Select "main" branch as source
4. Save and wait for deployment
5. Your site will be live at: `https://yourusername.github.io/airbnb-listings`

## Author

Your Name
- GitHub: [@yourusername](https://github.com/yourusername)
