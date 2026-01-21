function MainModule(listingsID = "#listings") {
  const me = {};

  const listingsElement = document.querySelector(listingsID);
  const listingCountElement = document.querySelector("#listingCount");
  const searchInput = document.querySelector("#searchInput");
  const sortSelect = document.querySelector("#sortSelect");

  let allListings = [];
  let filteredListings = [];

  function getListingCode(listing) {
    // Remove $ from price if it exists
    let priceValue = listing.price || 'N/A';
    if (typeof priceValue === 'string') {
      priceValue = priceValue.replace('$', '');
    }
    const price = priceValue !== 'N/A' ? `$${priceValue} / night` : 'N/A';

    // Get host information
    const hostName = listing.host_name || 'Unknown Host';
    const hostPhoto = listing.host_thumbnail_url || listing.host_picture_url || 'https://via.placeholder.com/50';

    // Get listing image
    const thumbnail = listing.picture_url || listing.thumbnail_url || 'https://via.placeholder.com/400x300';

    // Handle amenities
    let amenities = listing.amenities || [];
    if (typeof amenities === 'string') {
      try {
        amenities = JSON.parse(amenities);
      } catch (e) {
        amenities = [];
      }
    }

    // Get first 5 amenities
    const amenitiesList = amenities.slice(0, 5).map(amenity => 
      `<span class="badge bg-light text-dark me-1 mb-1">${amenity}</span>`
    ).join('');

    const moreAmenities = amenities.length > 5 ? 
      `<span class="badge bg-secondary me-1 mb-1">+${amenities.length - 5} more</span>` : '';

    // Creative addition: Rating badge
    const rating = listing.review_scores_rating;
    const ratingBadge = rating ? 
      `<div class="mb-2"><span class="badge rating-badge">Rating: ${rating.toFixed(1)} / 5.0</span></div>` : '';

    // Get description
    const description = listing.description || 'No description available.';

    return `
    <div class="col-lg-4 col-md-6 mb-4">
      <div class="listing card h-100">
        <img
          src="${thumbnail}"
          class="card-img-top listing-image"
          alt="${listing.name}"
          onerror="this.src='https://via.placeholder.com/400x300?text=No+Image'"
        />
        <div class="card-body">
          <h5 class="card-title">${listing.name}</h5>
          ${ratingBadge}
          <div class="price-badge mb-2">${price}</div>
          <p class="card-text listing-description">${description}</p>
          
          <div class="host-info mb-3">
            <div class="d-flex align-items-center host-card p-2 rounded">
              <img src="${hostPhoto}" 
                   alt="${hostName}" 
                   class="host-photo rounded-circle me-2"
                   onerror="this.src='https://via.placeholder.com/50'">
              <div>
                <small class="text-muted d-block">Hosted by</small>
                <strong>${hostName}</strong>
              </div>
            </div>
          </div>

          ${amenities.length > 0 ? `
            <div class="amenities">
              <small class="text-muted d-block mb-2">Amenities:</small>
              ${amenitiesList}${moreAmenities}
            </div>
          ` : ''}
        </div>
      </div>
    </div>
    `;
  }

  function redraw(listings) {
    if (listings.length === 0) {
      listingsElement.innerHTML = '<div class="col-12"><p class="text-center text-muted py-5">No listings found matching your criteria.</p></div>';
      if (listingCountElement) {
        listingCountElement.textContent = 'No listings found';
      }
      return;
    }

    listingsElement.innerHTML = "";
    listingsElement.innerHTML = listings.map(getListingCode).join("\n");
    
    // Update count
    if (listingCountElement) {
      listingCountElement.textContent = `Showing ${listings.length} of ${allListings.length} listings`;
    }
  }

  // Helper function to get numeric price
  function getNumericPrice(listing) {
    if (!listing.price) return 0;
    let priceStr = listing.price.toString().replace('$', '').replace(',', '');
    return parseFloat(priceStr) || 0;
  }

  // Search functionality
  function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    
    filteredListings = allListings.filter(listing => {
      const name = (listing.name || '').toLowerCase();
      const description = (listing.description || '').toLowerCase();
      const hostName = (listing.host_name || '').toLowerCase();
      
      return name.includes(searchTerm) || 
             description.includes(searchTerm) || 
             hostName.includes(searchTerm);
    });
    
    redraw(filteredListings);
  }

  // Sort functionality
  function handleSort() {
    const sortType = sortSelect.value;
    
    switch(sortType) {
      case 'price-low':
        filteredListings.sort((a, b) => getNumericPrice(a) - getNumericPrice(b));
        break;
      case 'price-high':
        filteredListings.sort((a, b) => getNumericPrice(b) - getNumericPrice(a));
        break;
      case 'name':
        filteredListings.sort((a, b) => 
          (a.name || '').localeCompare(b.name || '')
        );
        break;
      case 'rating':
        filteredListings.sort((a, b) => 
          (b.review_scores_rating || 0) - (a.review_scores_rating || 0)
        );
        break;
      default:
        filteredListings = [...allListings];
    }
    
    redraw(filteredListings);
  }

  async function loadData() {
    try {
      const res = await fetch("./airbnb_listings.json");
      const listings = await res.json();

      allListings = listings.slice(0, 50);
      filteredListings = [...allListings];

      // Setup event listeners
      searchInput.addEventListener('input', handleSearch);
      sortSelect.addEventListener('change', handleSort);

      me.redraw(filteredListings);
    } catch (error) {
      console.error('Error loading listings:', error);
      listingsElement.innerHTML = '<div class="col-12"><p class="text-danger text-center">Error loading listings. Please try again.</p></div>';
    }
  }

  me.redraw = redraw;
  me.loadData = loadData;

  return me;
}

const main = MainModule();
main.loadData();