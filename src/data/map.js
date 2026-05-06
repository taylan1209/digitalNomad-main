// Original map functionality with modifications for city display
function svgturkiyeharitasi() {
    const element = document.querySelector('#svg-turkiye-haritasi');
    const info = document.querySelector('.il-isimleri');
  
    element.addEventListener(
      'mouseover',
      function (event) {
        if (event.target.tagName === 'path') {
          info.innerHTML = [
            '<div>',
            event.target.parentNode.getAttribute('data-iladi'),
            '</div>'
          ].join('');
        }
      }
    );
  
    element.addEventListener(
      'mousemove',
      function (event) {
        info.style.top = event.pageY + 25 + 'px';
        info.style.left = event.pageX + 'px';
      }
    );
  
    element.addEventListener(
      'mouseout',
      function (event) {
        info.innerHTML = '';
      }
    );
  
    // Modified click handler to show city shape below
    element.addEventListener(
      'click',
      function (event) {
        if (event.target.tagName === 'path') {
          const parent = event.target.parentNode;
          const cityName = parent.getAttribute('data-iladi');
          const plateCode = parent.getAttribute('data-plakakodu');
          
          // Remove previous selection
          document.querySelectorAll('.selected-city').forEach(el => {
            el.classList.remove('selected-city');
            el.style.opacity = '1';
            el.style.transform = 'scale(1)';
          });
          
          // Mark this city as selected
          parent.classList.add('selected-city');
          parent.style.opacity = '0.8';
          parent.style.transform = 'scale(1.05)';
          parent.style.transition = 'all 0.3s ease';
          
          // Display city shape
          displayCityShape(cityName, plateCode);
        }
      }
    );
  }
  
  svgturkiyeharitasi();
  
// Map functionality for displaying clicked city shapes

// Sample cities data extracted from the TypeScript file
const citiesData = {
  'adana': {
    name: 'Adana',
    plateCode: '01',
    areaCode: '322',
    region: 'Akdeniz',
    path: 'M609.63,308.43l-2.343,1.625l-0.093,0.062l-5.969,3.718l-0.094,0.062h-0.125l-6.688,1.623l-1.813,2.25l-0.03,0.031'
  },
  'kirklareli': {
    name: 'Kırklareli',
    plateCode: '39',
    areaCode: '288',
    region: 'Marmara',
    path: 'M94.4,0L90,1.2L85.8,0.2L83.2,1.9L80.8,4.4L79.5,4.8L79.9,11.5L80.1,21L78.5,23.4L75.3,26.3L75,28.2L78.4,29.2L77.5,32.4L76.3,36.7L72.7,41.1L72.3,44.6L72.8,49.1L77.3,47.2L82.2,49.4L83.9,50.4L90.8,50.4L96.1,56.4L98,57.3L99.7,56.5L105,56L105.7,51.1L108.3,46.3L114.9,42.9L122.2,41.7L126.2,39.9L130.3,39.8L134.7,39.4L135.3,38.8L133.3,36L133.1,32L131.3,29.3L129.7,25.5L128.6,21.8L128.9,17.4L131.7,16.3L132.4,15L130.9,12.7L128.8,12.7L124.5,11.7L120.9,12.5L117,11.4L112.6,12.1L109.1,14.2L106.9,12.3L102.8,10.8L100.8,7.9L99.7,4.8z'
  },
  'istanbul': {
    name: 'İstanbul',
    plateCode: '34',
    areaCode: '212',
    region: 'Marmara',
    path: 'M136.272,39.497l-0.25,0.25l0.031,0.344l-0.344,0.031l-1.658,3.155l1.873,3.532l0.125,0.219l-0.125,0.25 l-2.408,4.53v0.031l-3.284,5.904v0.031l-4.098,6.686v0.031l-1.253,5.249l1.092,3.563l4.689-1.372h0.031h0.031l6.594-0.902h0.125 l0.125,0.031l2.874,1.158v-0.031c0,0,1.118,0.405,2.312,0.782c0.597,0.189,1.23,0.361,1.719,0.501 c0.245,0.07,0.433,0.118,0.594,0.156c0.161,0.039,0.312,0.062,0.25,0.062c0.178,0,0.291,0.05,0.438,0.094s0.321,0.088,0.5,0.156 c0.358,0.136,0.757,0.324,1.156,0.501c0.798,0.351,1.531,0.689,1.531,0.689l0.062,0.031l0.031,0.031l3.499,2.596v-0.062v-0.469 l0.469-0.031l2.656-0.124h0.406l0.094,0.406c0,0,0.122,0.564,0.249,1.219c0.105,0.539,0.182,1.038,0.218,1.469 c0.028,0.008,0.025,0.023,0.062,0.031c0.213,0.045,0.573,0.093,1,0.126c0.854,0.063,1.994,0.087,3.156,0.096 c2.325,0.017,4.656-0.059,4.656-0.059h0.219l0.125,0.125l0.781,0.656l1.312-0.718l0.094-0.031l0.094-0.031l3.188-0.248 l2.157-1.124l-0.594-0.344l-0.312-0.156l0.031-0.312l0.251-2.281l0.062-0.438h0.438l1.656,0.001h0.281l0.125,0.219l0.874,1.344 l1.782-1.249l0.626-2.719v-0.094l0.062-0.094l0.5-0.688l-0.687-2.281l-0.125-0.344l0.344-0.219l1.219-0.749l0.031-0.031 l1.439-2.03l0.062-0.094l0.532-1.219l-3.906-0.002h-0.094l-0.062-0.031l-4.311-1.502l-0.031-0.031h-0.031l-4.53-2.283 l-4.687-2.409l-5.436-2.784h-0.031l-5.529-3.534l-5.81-3.409l-0.031-0.031l-3.405-2.408h-0.031l-4.529-3.408l-0.031-0.031 l-0.031-0.031l-2.779-2.783L136.71,40.5l-0.031-0.062L136.272,39.497z M187.613,66.733l-2.876,1.342l-2.063,2.218l0.561,1.719l0.062,0.188l-0.125,0.188l-2.002,3.78 l-0.031,0.062l-0.062,0.062l-1.657,1.78l-0.564,3l1.593,1.595l0.031,0.031l2.093,2.47l0.031,0.031l2.249,2.282l0.062,0.031 l3.499,1.877l0.156,0.094l0.062,0.156l1.03,2.439l3.593,1.533l1.376-2.53l0.031-0.094l1.221-3.937l0.657-2.156l0.031-0.188 l0.188-0.094l3.657-2.154h0.031l2.626-1.405l0.188-0.062l0.188,0.031l1.625,0.376l0.094,0.031l0.062,0.031l3.593,2.158 l2.219-0.53l3.032-1.529h0.031l2.595-1.249h0.031l3.689-2.123l0.627-2.875c-0.638-0.155-3.737-0.913-4.593-1.159 c-0.842-0.24-4.405-1.127-4.405-1.127l-7.437-1.629l-0.031-0.031h-0.031l-5.561-1.878v-0.031h-0.031l-5.624-2.347L187.613,66.733z'
  },
  'ankara': {
    name: 'Ankara',
    plateCode: '06',
    areaCode: '312',
    region: 'İç Anadolu',
    path: 'M377.847,146.298l-2.155,2.408l-0.031,0.062l-0.031,0.031l-1.439,2.092l-0.094,0.125l-0.156,0.062'
  },
  'izmir': {
    name: 'İzmir',
    plateCode: '35',
    areaCode: '232',
    region: 'Ege',
    path: 'M39.422,218.611l-1.781,0.499l-0.032,3.594l1.156,1.438l0.031,0.031l1.063,1.281l0.031,0.031'
  },
  'edirne': {
    name: 'Edirne',
    plateCode: '22',
    areaCode: '284',
    region: 'Marmara',
    path: 'M94.432-0.224l-4.595,1.216l-0.094,0.031l-0.125-0.031l-4.249-0.971l-2.47,1.718'
  }
};

// Initialize the map functionality
document.addEventListener('DOMContentLoaded', function() {
  setupMapClickHandlers();
  initializeCityDisplay();
});

function setupMapClickHandlers() {
  // Get all city elements in the SVG
  const cityElements = document.querySelectorAll('#svg-turkiye-haritasi g[data-iladi]');
  
  cityElements.forEach(function(cityElement) {
    cityElement.style.cursor = 'pointer';
    
    // Add hover effects
    cityElement.addEventListener('mouseenter', function() {
      this.style.opacity = '0.8';
      this.style.transform = 'scale(1.02)';
      this.style.transition = 'all 0.3s ease';
    });
    
    cityElement.addEventListener('mouseleave', function() {
      if (!this.classList.contains('selected-city')) {
        this.style.opacity = '1';
        this.style.transform = 'scale(1)';
      }
    });
    
    // Add click handler
    cityElement.addEventListener('click', function() {
      const cityName = this.getAttribute('data-iladi');
      const plateCode = this.getAttribute('data-plakakodu');
      
      // Remove previous selection
      document.querySelectorAll('.selected-city').forEach(el => {
        el.classList.remove('selected-city');
        el.style.opacity = '1';
        el.style.transform = 'scale(1)';
      });
      
      // Mark this city as selected
      this.classList.add('selected-city');
      this.style.opacity = '0.8';
      this.style.transform = 'scale(1.05)';
      
      // Display city information
      displayCityShape(cityName, plateCode);
    });
  });
}

function initializeCityDisplay() {
  const cityDisplay = document.getElementById('cityDisplay');
  const cityInfo = document.getElementById('cityInfo');
  
  if (cityDisplay && cityInfo) {
    cityInfo.innerHTML = '<p>Haritada bir şehir seçin</p>';
  }
}

function displayCityShape(cityName, plateCode) {
  const cityDisplayTitle = document.getElementById('cityDisplayTitle');
  const citySvg = document.getElementById('citySvg');
  const cityInfo = document.getElementById('cityInfo');
  
  // Find city data by name (convert to lowercase and handle special characters)
  const cityKey = findCityKey(cityName);
  const cityData = citiesData[cityKey];
  
  if (cityData) {
    // Update title
    cityDisplayTitle.textContent = `${cityData.name} - ${cityData.plateCode}`;
    
    // Clear previous SVG content
    citySvg.innerHTML = '';
    
    // Calculate bounding box for the path to center it properly
    const tempSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const tempPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    tempPath.setAttribute('d', cityData.path);
    tempSvg.appendChild(tempPath);
    document.body.appendChild(tempSvg);
    
    try {
      const bbox = tempPath.getBBox();
      document.body.removeChild(tempSvg);
      
      // Calculate scale to fit the shape nicely in the display area
      const padding = 20;
      const displayWidth = 200 - (padding * 2);
      const displayHeight = 200 - (padding * 2);
      const scaleX = displayWidth / bbox.width;
      const scaleY = displayHeight / bbox.height;
      const scale = Math.min(scaleX, scaleY, 3); // Max scale of 3
      
      // Calculate translation to center the shape
      const scaledWidth = bbox.width * scale;
      const scaledHeight = bbox.height * scale;
      const translateX = (200 - scaledWidth) / 2 - (bbox.x * scale);
      const translateY = (200 - scaledHeight) / 2 - (bbox.y * scale);
      
      // Create the path element
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', cityData.path);
      path.setAttribute('transform', `translate(${translateX}, ${translateY}) scale(${scale})`);
      path.setAttribute('fill', '#3498db');
      path.setAttribute('stroke', '#2c3e50');
      path.setAttribute('stroke-width', '2');
      path.setAttribute('filter', 'drop-shadow(3px 3px 6px rgba(0, 0, 0, 0.3))');
      
      // Add animation
      path.style.animation = 'cityShapeAppear 0.5s ease-out';
      
      citySvg.appendChild(path);
    } catch (error) {
      // Fallback if getBBox fails
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', cityData.path);
      path.setAttribute('transform', 'scale(0.5) translate(50, 50)');
      path.setAttribute('fill', '#3498db');
      path.setAttribute('stroke', '#2c3e50');
      path.setAttribute('stroke-width', '2');
      citySvg.appendChild(path);
      document.body.removeChild(tempSvg);
    }
    
    // Update city information
    cityInfo.innerHTML = `
      <div class="city-details">
        <p><strong>Şehir:</strong> ${cityData.name}</p>
        <p><strong>Plaka Kodu:</strong> ${cityData.plateCode}</p>
        <p><strong>Alan Kodu:</strong> ${cityData.areaCode}</p>
        <p><strong>Bölge:</strong> ${cityData.region}</p>
      </div>
    `;
    
    // Add pulse effect to the city display
    const cityDisplay = document.getElementById('cityDisplay');
    cityDisplay.style.animation = 'cityDisplayPulse 0.6s ease-out';
    
    // Remove animation after it completes
    setTimeout(() => {
      cityDisplay.style.animation = '';
    }, 600);
    
  } else {
    // City not found in data
    cityDisplayTitle.textContent = `${cityName} - ${plateCode}`;
    citySvg.innerHTML = `
      <text x="100" y="100" text-anchor="middle" fill="#7f8c8d" font-size="14">
        Bu şehir için SVG verisi bulunamadı
      </text>
    `;
    
    cityInfo.innerHTML = `
      <div class="city-details">
        <p><strong>Şehir:</strong> ${cityName}</p>
        <p><strong>Plaka Kodu:</strong> ${plateCode}</p>
        <p>SVG şekil verisi henüz yüklenmemiş.</p>
      </div>
    `;
  }
}

function findCityKey(cityName) {
  // Convert city name to match our data keys
  const normalized = cityName.toLowerCase()
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ş/g, 's')
    .replace(/ü/g, 'u')
    .replace(/\s+/g, '')
    .replace(/[^\w]/g, '');
  
  // Check direct matches first
  if (citiesData[normalized]) {
    return normalized;
  }
  
  // Check for special cases
  const specialCases = {
    'kirklareli': 'kirklareli',
    'kırklareli': 'kirklareli',
    'istanbul': 'istanbul-avrupa',
    'istanbulavrupa': 'istanbul-avrupa',
    'edirne': 'edirne',
    'ankara': 'ankara',
    'izmir': 'izmir',
    'adana': 'adana'
  };
  
  if (specialCases[normalized]) {
    return specialCases[normalized];
  }
  
  // Return the normalized key even if not found
  return normalized;
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes cityShapeAppear {
    0% {
      opacity: 0;
      transform: scale(0.5);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
  
  @keyframes cityDisplayPulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
    100% {
      transform: scale(1);
    }
  }
  
  .city-details {
    text-align: left;
    max-width: 300px;
    margin: 0 auto;
  }
  
  .city-details p {
    margin: 8px 0;
    color: #2c3e50;
  }
  
  .city-details strong {
    color: #34495e;
  }
`;

document.head.appendChild(style);
  