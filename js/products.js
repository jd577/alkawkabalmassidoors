/**
 * Shared product catalogue.
 * Edit this file to change product names, prices, descriptions, images or
 * WhatsApp inquiry wording across the whole website.
 */
(function () {
  'use strict';

  var WHATSAPP_NUMBER = '971582360038';
  var WHATSAPP_BASE_URL = 'https://wa.me/' + WHATSAPP_NUMBER;

  var PRODUCTS = [
    {
      id: 'cast-aluminum-door',
      name: 'Cast Aluminum Door',
      price: 'AED 1,200',
      priceNote: 'per square meter',
      description: 'Premium cast aluminum door with an elegant and durable design.',
      image: 'assets/images/doors/cast-aluminum-door.jpg',
      alt: 'Bronze cast aluminum double entry doors with slim vertical handles and a black frame',
      category: 'Aluminum',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Cast Aluminum Door. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Cast Aluminum Door. Please let me know which dimensions and details you need.'
    },
    {
      id: 'wpc-simple-door',
      name: 'WPC Doors (Simple)',
      price: 'AED 1,200',
      priceNote: '',
      description: 'Simple and modern WPC door suitable for contemporary interiors.',
      image: 'assets/images/doors/wpc-simple-door.jpg',
      alt: 'Grey WPC door with a slim geometric silver inlay and a lever handle',
      category: 'WPC',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your WPC Doors (Simple). Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the WPC Doors (Simple). Please let me know which dimensions and details you need.'
    },
    {
      id: 'wpc-long-sheet-door',
      name: 'WPC Doors (Long Sheet Both Sides)',
      price: 'AED 1,300',
      priceNote: '',
      description: 'WPC door featuring a long-sheet design on both sides.',
      image: 'assets/images/doors/wpc-long-sheet-door.jpg',
      alt: 'Taupe WPC door with a long-sheet finish and a higher panel above the door leaf',
      category: 'WPC',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your WPC Doors (Long Sheet Both Sides). Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the WPC Doors (Long Sheet Both Sides). Please let me know which dimensions and details you need.'
    },
    {
      id: 'simple-aluminum-door',
      name: 'Simple Aluminum Door',
      price: 'AED 900',
      priceNote: '',
      description: 'Practical and modern aluminum door with a clean appearance.',
      image: 'assets/images/doors/simple-aluminum-door.jpg',
      alt: 'Dark charcoal aluminum door with frosted glass panels and a silver lever handle',
      category: 'Aluminum',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Simple Aluminum Door. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Simple Aluminum Door. Please let me know which dimensions and details you need.'
    },
    {
      id: 'folding-door',
      name: 'Folding Door',
      price: 'AED 1,800',
      priceNote: '',
      description: 'Space-saving folding door suitable for functional interior spaces.',
      image: 'assets/images/doors/folding-door.jpg',
      alt: 'Warm wooden folding door with narrow vertical slats and small top pulls',
      category: 'Folding',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Folding Door. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Folding Door. Please let me know which dimensions and details you need.'
    },
    {
      id: 'hidden-door',
      name: 'Hidden Door',
      price: 'AED 2,500',
      priceNote: '',
      description: 'Minimalist hidden door designed to blend seamlessly with its surroundings.',
      image: 'assets/images/doors/hidden-door.jpg',
      alt: 'Woodgrain wall with a concealed door opened beside a marked invisible-door plaque',
      category: 'Hidden',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Hidden Door. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Hidden Door. Please let me know which dimensions and details you need.'
    },
    {
      id: 'sliding-single-door',
      name: 'Sliding Door Single',
      price: 'AED 1,800',
      priceNote: '',
      description: 'Single sliding door with a modern, space-efficient design.',
      image: 'assets/images/doors/sliding-single-door.jpg',
      alt: 'Grey sliding door panel with a slim recessed black pull, shown as a representative sliding-door image',
      category: 'Sliding',
      featured: false,
      inquiryMessage: 'Hello, I am interested in your Sliding Door Single. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Sliding Door Single. Please let me know which dimensions and details you need.'
    },
    {
      id: 'sliding-double-door',
      name: 'Sliding Door Double',
      price: 'AED 3,000',
      priceNote: '',
      description: 'Double sliding door designed for wider openings and contemporary spaces.',
      image: 'assets/images/doors/sliding-double-door.jpg',
      alt: 'Two dark grey sliding door panels parted in the centre of a wide opening',
      category: 'Sliding',
      featured: true,
      inquiryMessage: 'Hello, I am interested in your Sliding Door Double. Please share more details and quotation information.',
      quoteMessage: 'Hello, I would like to request a quote for the Sliding Door Double. Please let me know which dimensions and details you need.'
    }
  ];

  function buildWhatsAppUrl(message) {
    if (!message) {
      return WHATSAPP_BASE_URL;
    }
    return WHATSAPP_BASE_URL + '?text=' + encodeURIComponent(message);
  }

  function getProductById(id) {
    return PRODUCTS.find(function (product) {
      return product.id === id;
    }) || null;
  }

  window.DOOR_CATALOGUE = {
    products: PRODUCTS,
    whatsappNumber: WHATSAPP_NUMBER,
    whatsappBaseUrl: WHATSAPP_BASE_URL,
    buildWhatsAppUrl: buildWhatsAppUrl,
    getProductById: getProductById
  };
})();
