/**
 * SoundstageGuide Centralized Affiliate Product Catalog & Conversion Engine
 * -------------------------------------------------------------------------
 * Single source of truth for all Amazon product links across all 42 pages.
 *
 * Features:
 *  1. Direct canonical Amazon product URLs (/dp/<ASIN>?tag=...) for every verified ASIN.
 *  2. Safe search fallback ONLY when an ASIN slot is blank (zero 404 Amazon dog pages).
 *  3. Amazon OneLink & International Geo-Routing + user-selectable Store Switcher.
 *  4. Automatic GA4 outbound click tracking (`affiliate_click` event).
 *
 * HOW TO UPDATE AN ASIN OR ADD INTERNATIONAL TAGS:
 *  - Paste any 10-character Amazon UK ASIN (e.g. from SiteStripe) into `asin.uk` below.
 *    Every link to that product across index.html and all 40 guides updates instantly.
 *  - If you use Amazon OneLink (recommended), leave non-UK tags empty ('') and link your
 *    international Store IDs inside Amazon UK Associates Central -> Tools -> OneLink.
 *  - If you prefer direct client-side geo-routing instead of OneLink, enter your US/CA/EU
 *    Associate Store IDs in AFFILIATE_CONFIG.stores below.
 */
(function (window, document) {
  'use strict';

  const AFFILIATE_CONFIG = {
    defaultStore: 'uk',
    storageKey: 'ssg_amazon_store',
    stores: {
      uk: { key: 'uk', label: 'Amazon UK', shortLabel: 'UK', flag: '🇬🇧', domain: 'www.amazon.co.uk', tag: 'soundstageguide-21', currency: 'GBP' },
      us: { key: 'us', label: 'Amazon US', shortLabel: 'US', flag: '🇺🇸', domain: 'www.amazon.com', tag: '', currency: 'USD' },
      ca: { key: 'ca', label: 'Amazon CA', shortLabel: 'CA', flag: '🇨🇦', domain: 'www.amazon.ca', tag: '', currency: 'CAD' },
      de: { key: 'de', label: 'Amazon DE', shortLabel: 'DE', flag: '🇩🇪', domain: 'www.amazon.de', tag: '', currency: 'EUR' },
      fr: { key: 'fr', label: 'Amazon FR', shortLabel: 'FR', flag: '🇫🇷', domain: 'www.amazon.fr', tag: '', currency: 'EUR' },
      es: { key: 'es', label: 'Amazon ES', shortLabel: 'ES', flag: '🇪🇸', domain: 'www.amazon.es', tag: '', currency: 'EUR' },
      it: { key: 'it', label: 'Amazon IT', shortLabel: 'IT', flag: '🇮🇹', domain: 'www.amazon.it', tag: '', currency: 'EUR' },
      au: { key: 'au', label: 'Amazon AU', shortLabel: 'AU', flag: '🇦🇺', domain: 'www.amazon.com.au', tag: '', currency: 'AUD' }
    }
  };

  /**
   * Centralized Product Catalog
   * - `asin`: Direct canonical Amazon ASINs per store (defaults to `uk` if regional override omitted).
   * - `variants`: Optional Black / White colorway ASINs for Sonos speakers.
   * - `fallbackQuery`: Used ONLY if `asin` is empty, preventing 404s until an ASIN is added.
   */
  const PRODUCTS = {
    // =========================================================================
    // TIER 1: CORE SONOS SPEAKERS (Official Amazon SiteStripe Direct Links)
    // =========================================================================
    'sonos-arc-ultra': {
      name: 'Sonos Arc Ultra',
      shortName: 'Arc Ultra',
      brand: 'Sonos',
      category: 'soundbar',
      tagline: 'Flagship 9.1.4 Dolby Atmos soundbar with Sound Motion™ woofer',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B05MaH7L2',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0DDZC1KP7' } },
        white: { label: 'White', asin: { uk: 'B0DDZC1KP7' } }
      },
      fallbackQuery: 'Sonos Arc Ultra'
    },
    'sonos-arc': {
      name: 'Sonos Arc Ultra (Arc Successor)',
      shortName: 'Arc Ultra',
      brand: 'Sonos',
      category: 'soundbar',
      tagline: 'Flagship Dolby Atmos soundbar replacing original Sonos Arc',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B05MaH7L2',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0DDZC1KP7' } },
        white: { label: 'White', asin: { uk: 'B0DDZC1KP7' } }
      },
      fallbackQuery: 'Sonos Arc Ultra'
    },
    'sonos-beam-gen2': {
      name: 'Sonos Beam (Gen 2)',
      shortName: 'Beam (Gen 2)',
      brand: 'Sonos',
      category: 'soundbar',
      tagline: 'Compact Dolby Atmos smart soundbar for small-to-medium rooms',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0jh3zs0n',
      variants: {
        black: { label: 'Black', asin: { uk: 'B09B12MGXM' } },
        white: { label: 'White', asin: { uk: 'B09B12MGXM' } }
      },
      fallbackQuery: 'Sonos Beam Gen 2'
    },
    'sonos-ray': {
      name: 'Sonos Ray',
      shortName: 'Ray',
      brand: 'Sonos',
      category: 'soundbar',
      tagline: 'All-forward-firing compact soundbar built for desks & enclosed consoles',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0eWoXzw6',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0DDVFH7ZR' } },
        white: { label: 'White', asin: { uk: 'B0DDVFH7ZR' } }
      },
      fallbackQuery: 'Sonos Ray Soundbar'
    },
    'sonos-era-100': {
      name: 'Sonos Era 100',
      shortName: 'Era 100',
      brand: 'Sonos',
      category: 'speaker',
      tagline: 'Next-gen compact stereo smart speaker with Quick Trueplay',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0jcztmHv',
      variants: {
        black: { label: 'Black', asin: { uk: '' } },
        white: { label: 'White', asin: { uk: '' } }
      },
      fallbackQuery: 'Sonos Era 100'
    },
    'sonos-era-300': {
      name: 'Sonos Era 300',
      shortName: 'Era 300',
      brand: 'Sonos',
      category: 'speaker',
      tagline: 'Flagship spatial audio & Dolby Atmos rear surround speaker',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B01BWnezq',
      variants: {
        black: { label: 'Black', asin: { uk: '' } },
        white: { label: 'White', asin: { uk: '' } }
      },
      fallbackQuery: 'Sonos Era 300'
    },
    'sonos-five': {
      name: 'Sonos Five',
      shortName: 'Sonos Five',
      brand: 'Sonos',
      category: 'speaker',
      tagline: 'High-fidelity stereo speaker with 3.5mm analog turntable line-in',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0dVVOeNz',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0876TVDYG' } },
        white: { label: 'White', asin: { uk: 'B0876TVDYG' } }
      },
      fallbackQuery: 'Sonos Five'
    },
    'sonos-sub-4': {
      name: 'Sonos Sub 4',
      shortName: 'Sub 4',
      brand: 'Sonos',
      category: 'subwoofer',
      tagline: 'Flagship force-canceling wireless subwoofer with matte finish',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B056Dd1LJ',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0DDXNSD1C' } },
        white: { label: 'White', asin: { uk: 'B0DDXNSD1C' } }
      },
      fallbackQuery: 'Sonos Sub 4'
    },
    'sonos-sub-mini': {
      name: 'Sonos Sub Mini',
      shortName: 'Sub Mini',
      brand: 'Sonos',
      category: 'subwoofer',
      tagline: 'Sealed cylindrical force-canceling subwoofer ideal for flats & small rooms',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0aVFecl7',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0BF61ZLC9' } },
        white: { label: 'White', asin: { uk: 'B0BF61ZLC9' } }
      },
      fallbackQuery: 'Sonos Sub Mini'
    },
    'sonos-move-2': {
      name: 'Sonos Move 2',
      shortName: 'Move 2',
      brand: 'Sonos',
      category: 'portable',
      tagline: 'IP56 weather-resistant portable stereo speaker with Auto Trueplay',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B0eSsAKHa',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0CHFG17Q3' } },
        white: { label: 'White', asin: { uk: 'B0CHFG17Q3' } }
      },
      fallbackQuery: 'Sonos Move 2'
    },
    'sonos-roam-2': {
      name: 'Sonos Roam 2',
      shortName: 'Roam 2',
      brand: 'Sonos',
      category: 'portable',
      tagline: 'IP67 waterproof ultra-portable Wi-Fi & Bluetooth speaker',
      hasColorVariants: true,
      directUrl: 'https://link.amazon/B04EVRjX5',
      variants: {
        black: { label: 'Black', asin: { uk: 'B0D37BY6ZR' } },
        white: { label: 'White', asin: { uk: 'B0D37BY6ZR' } }
      },
      fallbackQuery: 'Sonos Roam 2'
    },
    'sonos-amp': {
      name: 'Sonos Amp',
      shortName: 'Sonos Amp',
      brand: 'Sonos',
      category: 'component',
      tagline: '125W/channel wireless streaming amplifier for passive & architectural speakers',
      directUrl: 'https://link.amazon/B0gLwqSvQ',
      asin: { uk: 'B082W8322S' },
      fallbackQuery: 'Sonos Amp'
    },
    'sonos-port': {
      name: 'Sonos Port',
      shortName: 'Sonos Port',
      brand: 'Sonos',
      category: 'component',
      tagline: 'Versatile streaming component for vintage stereo receivers & amplifiers',
      asin: { uk: '' }, // Drop verified SiteStripe UK ASIN here to switch to /dp/
      fallbackQuery: 'Sonos Port'
    },
    'sonos-in-ceiling': {
      name: 'Sonos In-Ceiling Speakers by Sonance (Pair)',
      shortName: 'In-Ceiling by Sonance',
      brand: 'Sonos',
      category: 'architectural',
      tagline: 'Architectural 6" in-ceiling speakers with Trueplay support via Sonos Amp',
      asin: { uk: '' }, // Drop SiteStripe UK ASIN here to switch to /dp/
      fallbackQuery: 'Sonos Architectural In-Ceiling Speakers Sonance'
    },
    'sonos-in-wall': {
      name: 'Sonos In-Wall Speakers by Sonance (Pair)',
      shortName: 'In-Wall by Sonance',
      brand: 'Sonos',
      category: 'architectural',
      tagline: 'Flush architectural in-wall speakers engineered for acoustically transparent setups',
      asin: { uk: '' }, // Drop SiteStripe UK ASIN here
      fallbackQuery: 'Sonos In-Wall Speakers Sonance'
    },
    'sonos-outdoor': {
      name: 'Sonos Outdoor Speakers by Sonance (Pair)',
      shortName: 'Outdoor by Sonance',
      brand: 'Sonos',
      category: 'architectural',
      tagline: 'Weatherproof outdoor patio & pergola speakers powered by Sonos Amp',
      asin: { uk: '' }, // Drop SiteStripe UK ASIN here
      fallbackQuery: 'Sonos Outdoor by Sonance Speakers'
    },

    // =========================================================================
    // TIER 2: DEDICATED SONOS MOUNTS, STANDS & CHARGERS
    // (Drop exact SiteStripe UK ASINs into `asin.uk` to flip instantly to /dp/)
    // =========================================================================
    'sanus-arc-extendable-wall': {
      name: 'Sanus Extendable Wall Mount for Sonos Arc / Arc Ultra (WSSAWM1)',
      shortName: 'Sanus Extendable Arc Wall Mount',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Extends up to 5 inches from the wall so Atmos drivers clear deep TVs',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSAWM1 Extendable Wall Mount Sonos Arc'
    },
    'sanus-arc-tv-vesa': {
      name: 'Sanus Soundbar TV Mount (VESA Attached) for Sonos Arc / Arc Ultra',
      shortName: 'Sanus VESA TV Mount for Arc',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Bolts directly to your TV VESA holes so the soundbar moves with swivel brackets',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSATM1 Soundbar TV Mount Sonos Arc'
    },
    'sonos-arc-ultra-wall-official': {
      name: 'Official Sonos Arc Ultra Wall Mount',
      shortName: 'Official Arc Ultra Wall Mount',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Ultra-slim steel wall bracket engineered for Arc Ultra Sound Motion bass',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Arc Ultra Wall Mount Official'
    },
    'sonos-arc-wall-official': {
      name: 'Official Sonos Arc Wall Mount',
      shortName: 'Official Arc Wall Mount',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Official low-profile wall mount with magnetic EQ auto-detection',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Arc Wall Mount Official'
    },
    'sanus-beam-tv-vesa': {
      name: 'Sanus Soundbar TV Mount for Sonos Beam (WSSBM1)',
      shortName: 'Sanus Beam TV Mount',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Attaches directly beneath your TV VESA bracket for clean side-driver clearance',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSBM1 TV Mount Sonos Beam'
    },
    'soundxtra-beam-stand': {
      name: 'SoundXtra Desk Stand & Riser for Sonos Beam',
      shortName: 'SoundXtra Beam Stand',
      brand: 'SoundXtra',
      category: 'stand',
      tagline: 'Elevates and angles the Beam Gen 2 cleanly above TV stand feet',
      asin: { uk: '' },
      fallbackQuery: 'SoundXtra Stand Sonos Beam'
    },
    'sonos-ray-wall-mount': {
      name: 'Sonos Ray Wall Mount Bracket',
      shortName: 'Sonos Ray Wall Mount',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Clean low-profile wall bracket for forward-firing Sonos Ray placement',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Ray Wall Mount'
    },
    'sanus-era100-stand': {
      name: 'Sanus Fixed-Height Floor Stand for Sonos Era 100 (WSSE11)',
      shortName: 'Sanus Era 100 Floor Stand',
      brand: 'Sanus',
      category: 'stand',
      tagline: 'Positions Era 100 tweeters at optimal seated ear height with concealed cabling',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSE11 Floor Stand Sonos Era 100'
    },
    'sanus-era100-stand-adj': {
      name: 'Sanus Height-Adjustable Speaker Stands for Sonos Era 100 / 300',
      shortName: 'Sanus Adjustable Era Stands',
      brand: 'Sanus',
      category: 'stand',
      tagline: '17 inches of smooth height adjustment to clear high sofa backs',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSE1A1 Adjustable Speaker Stand Sonos Era'
    },
    'sanus-era100-wall': {
      name: 'Sanus Tilt & Swivel Wall Mount for Sonos Era 100',
      shortName: 'Sanus Era 100 Wall Mount',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Tool-free tilt and swivel adjustment for ideal rear surround toe-in',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSWM1 Wall Mount Sonos Era 100'
    },
    'sonos-era100-wall-official': {
      name: 'Official Sonos Era 100 Wall Mount',
      shortName: 'Official Era 100 Wall Mount',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Color-matched official bracket with built-in clearance for rear adapters',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Era 100 Wall Mount Official'
    },
    'sanus-era300-stand': {
      name: 'Sanus Fixed-Height Floor Stand for Sonos Era 300 (WSSE31)',
      shortName: 'Sanus Era 300 Floor Stand',
      brand: 'Sanus',
      category: 'stand',
      tagline: 'Heavy-base acoustic floor stand built specifically for the Era 300 chassis',
      asin: { uk: '' },
      fallbackQuery: 'Sanus WSSE31 Floor Stand Sonos Era 300'
    },
    'sanus-era300-wall': {
      name: 'Sanus Tilt & Swivel Wall Mount for Sonos Era 300',
      shortName: 'Sanus Era 300 Wall Mount',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Supports upright or inverted ceiling-adjacent mounting with secure locking',
      asin: { uk: '' },
      fallbackQuery: 'Sanus Wall Mount Sonos Era 300'
    },
    'sonos-era300-wall-official': {
      name: 'Official Sonos Era 300 Wall Mount',
      shortName: 'Official Era 300 Wall Mount',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Official invertible wall bracket engineered for full side & height clearance',
      asin: { uk: '' },
      fallbackQuery: 'Official Sonos Era 300 Wall Mount'
    },
    'flexson-five-stand': {
      name: 'Flexson Floor Stand for Sonos Five',
      shortName: 'Flexson Five Floor Stand',
      brand: 'Flexson',
      category: 'stand',
      tagline: 'Heavy steel floor stand positioning Sonos Five at ear level away from walls',
      asin: { uk: '' },
      fallbackQuery: 'Flexson Floor Stand Sonos Five'
    },
    'flexson-five-wall': {
      name: 'Flexson Wall Mount for Sonos Five',
      shortName: 'Flexson Five Wall Mount',
      brand: 'Flexson',
      category: 'mount',
      tagline: 'Tilt-and-swivel bracket supporting horizontal or vertical Sonos Five mounting',
      asin: { uk: '' },
      fallbackQuery: 'Flexson Wall Mount Sonos Five'
    },
    'sanus-five-stand': {
      name: 'Sanus Speaker Stand for Sonos Five',
      shortName: 'Sanus Five Floor Stand',
      brand: 'Sanus',
      category: 'stand',
      tagline: 'Supports vertical or horizontal Sonos Five orientation with carpet spikes',
      asin: { uk: '' },
      fallbackQuery: 'Sanus Floor Stand Sonos Five'
    },
    'sanus-sub-wall-mount': {
      name: 'Sanus Wall Mount Bracket for Sonos Sub',
      shortName: 'Sanus Sub Wall Mount',
      brand: 'Sanus',
      category: 'mount',
      tagline: 'Heavy-gauge steel mount lifting Sonos Sub cleanly off hardwood or carpet floors',
      asin: { uk: '' },
      fallbackQuery: 'Sanus Sonos Sub Wall Mount'
    },
    'sonos-move2-charging-base': {
      name: 'Official Sonos Move 2 Wireless Charging Base',
      shortName: 'Move 2 Charging Base',
      brand: 'Sonos',
      category: 'accessory',
      tagline: 'Extra indoor/patio charging ring dock for seamless Grab-and-Go Move 2 use',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Move 2 Wireless Charging Base'
    },
    'sonos-move-wall-hook': {
      name: 'Official Sonos Move Wall Hook',
      shortName: 'Move Wall Hook',
      brand: 'Sonos',
      category: 'mount',
      tagline: 'Weatherproof aluminum wall hook for safe outdoor patio & pergola hanging',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Move Wall Hook'
    },
    'sonos-roam-wireless-charger': {
      name: 'Official Sonos Roam Wireless Magnetic Charger',
      shortName: 'Roam Magnetic Charger',
      brand: 'Sonos',
      category: 'accessory',
      tagline: 'Snap-on IP54 magnetic wireless charging pad for bathrooms & bedside tables',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Roam Wireless Charger'
    },
    'sonos-roam-wall-mount': {
      name: 'Wall Mount Bracket for Sonos Roam 2',
      shortName: 'Roam 2 Wall Mount',
      brand: 'Flexson',
      category: 'mount',
      tagline: 'Keeps Roam 2 off wet bathroom counters and positions tweeter at ear level',
      asin: { uk: '' },
      fallbackQuery: 'Flexson Wall Mount Sonos Roam'
    },
    'vogels-sonos-wall-mount': {
      name: "Vogel's Tilting & Swiveling Wall Mount for Sonos",
      shortName: "Vogel's Sonos Wall Mount",
      brand: "Vogel's",
      category: 'mount',
      tagline: 'Precision 70° swivel and 30° downward tilt for high rear-wall surrounds',
      asin: { uk: '' },
      fallbackQuery: 'Vogels Wall Mount Sonos'
    },
    'sonos-line-in-adapter': {
      name: 'Official Sonos USB-C Line-In Adapter',
      shortName: 'Sonos Line-In Adapter',
      brand: 'Sonos',
      category: 'accessory',
      tagline: 'Connects turntables & analog audio sources to Era 100, Era 300, or Move 2',
      asin: { uk: '' },
      fallbackQuery: 'Sonos Line-In Adapter USB-C'
    },

    // =========================================================================
    // TIER 3: ACOUSTIC ISOLATION, TREATMENT & HOME CINEMA HARDWARE
    // =========================================================================
    'isoacoustics-iso-puck-mini': {
      name: 'IsoAcoustics ISO-Puck Mini Isolation Absorbers (8-Pack)',
      shortName: 'IsoAcoustics ISO-Puck Mini',
      brand: 'IsoAcoustics',
      category: 'isolation',
      tagline: 'Pro-grade vibration decoupling pucks that stop shelf & nightstand buzz',
      asin: { uk: '' },
      fallbackQuery: 'IsoAcoustics ISO-Puck Mini'
    },
    'auralex-subdude-ii': {
      name: 'Auralex SubDude-II Subwoofer Acoustic Isolation Pad',
      shortName: 'Auralex SubDude-II',
      brand: 'Auralex',
      category: 'isolation',
      tagline: 'Decouples subwoofers from hollow hardwood & thick carpet floors',
      asin: { uk: '' },
      fallbackQuery: 'Auralex SubDude-II Subwoofer Isolation'
    },
    'svs-soundpath-isolation': {
      name: 'SVS SoundPath Subwoofer Isolation System (4-Pack)',
      shortName: 'SVS SoundPath Isolation Feet',
      brand: 'SVS',
      category: 'isolation',
      tagline: 'Elastomer decoupling feet reducing structural floor rattle & neighbor bleed',
      asin: { uk: '' },
      fallbackQuery: 'SVS SoundPath Subwoofer Isolation System'
    },
    'acoustic-isolation-pads': {
      name: 'High-Density Acoustic Isolation Foam Pads / Wedges',
      shortName: 'Acoustic Isolation Pads',
      brand: 'Acoustic',
      category: 'isolation',
      tagline: 'Absorbs cabinet resonance and angles speakers cleanly toward seated ear level',
      asin: { uk: '' },
      fallbackQuery: 'Acoustic Isolation Pads Studio Monitor'
    },
    'silicone-isolation-feet': {
      name: 'Silicone Acoustic Isolation Feet Pads',
      shortName: 'Silicone Isolation Pads',
      brand: 'Hudson Hi-Fi',
      category: 'isolation',
      tagline: 'Hemisphere platinum-silicone pads stopping furniture buzz & under-couch rattle',
      asin: { uk: '' },
      fallbackQuery: 'Hudson Hi-Fi Silicone Isolation Feet'
    },
    'auralex-bass-traps': {
      name: 'Auralex LENRD Corner Acoustic Bass Traps',
      shortName: 'Auralex Corner Bass Traps',
      brand: 'Auralex',
      category: 'treatment',
      tagline: 'Absorbs 80–250 Hz corner standing waves for tighter, cleaner bass',
      asin: { uk: '' },
      fallbackQuery: 'Auralex Corner Bass Traps'
    },
    'wood-slat-acoustic-panels': {
      name: 'Wood Slat Acoustic Wall Damping Panels',
      shortName: 'Wood Slat Acoustic Panels',
      brand: 'Acoustic',
      category: 'treatment',
      tagline: 'Designer felt-backed oak slat panels taming living room flutter echo',
      asin: { uk: '' },
      fallbackQuery: 'Wood Slat Wall Acoustic Panels'
    },
    'decorative-acoustic-panels': {
      name: 'Decorative Sound Absorbing Acoustic Panels',
      shortName: 'Sound Absorbing Panels',
      brand: 'Acoustic',
      category: 'treatment',
      tagline: 'Broadband fiberglass/fabric wall panels reducing slap echo on bare walls',
      asin: { uk: '' },
      fallbackQuery: 'Acoustic Sound Absorbing Wall Panels Fabric'
    },
    'rug-pad-acoustic': {
      name: 'Thick Felt & Rubber Acoustic Area Rug Pad',
      shortName: 'Felt & Rubber Rug Pad',
      brand: 'Gorilla Grip',
      category: 'treatment',
      tagline: 'Adds dense under-rug floor absorption to tame harsh hardwood reflections',
      asin: { uk: '' },
      fallbackQuery: 'Felt Rubber Area Rug Pad Thick'
    },
    'thermal-acoustic-curtains': {
      name: 'Heavy Thermal Blackout Acoustic Curtains',
      shortName: 'Heavy Acoustic Curtains',
      brand: 'NICETOWN',
      category: 'treatment',
      tagline: 'Triple-weave heavy drapes damping high-frequency glass window reflections',
      asin: { uk: '' },
      fallbackQuery: 'NICETOWN Thermal Blackout Curtains'
    },
    'kanto-s2-desktop-stands': {
      name: 'Kanto S2 Angled Desktop Speaker Stands',
      shortName: 'Kanto S2 Desktop Stands',
      brand: 'Kanto',
      category: 'stand',
      tagline: '16° upward tilt with foam isolation to aim nearfield audio at ear level',
      asin: { uk: '' },
      fallbackQuery: 'Kanto S2 Desktop Speaker Stands'
    },
    'kanto-sp26pl-stands': {
      name: 'Kanto SP26PL 26-Inch Bookshelf Speaker Stands',
      shortName: 'Kanto SP26PL Stands',
      brand: 'Kanto',
      category: 'stand',
      tagline: 'Heavy steel floor stands isolating passive bookshelf speakers paired with Sonos Amp',
      asin: { uk: '' },
      fallbackQuery: 'Kanto SP26PL Speaker Stands'
    },
    'cubilux-usb-optical': {
      name: 'Cubilux USB to Optical TOSLink Audio Adapter',
      shortName: 'Cubilux USB-to-Optical Adapter',
      brand: 'Cubilux',
      category: 'accessory',
      tagline: 'Zero-latency optical SPDIF output connecting gaming PCs straight to Sonos Ray',
      asin: { uk: '' },
      fallbackQuery: 'Cubilux USB Optical Audio Adapter'
    },
    'kabeldirekt-rca-cable': {
      name: 'KabelDirekt Dual-Shielded RCA Stereo Audio Cable',
      shortName: 'KabelDirekt RCA Cable',
      brand: 'KabelDirekt',
      category: 'accessory',
      tagline: 'Clean shielded analog interconnect for Sonos Port and vintage stereo receivers',
      asin: { uk: '' },
      fallbackQuery: 'KabelDirekt RCA Stereo Cable'
    },
    'besign-ground-loop-isolator': {
      name: 'BESIGN Ground Loop Noise Isolator',
      shortName: 'BESIGN Ground Loop Isolator',
      brand: 'BESIGN',
      category: 'accessory',
      tagline: 'Eliminates 50/60 Hz AC mains hum when integrating Sonos Port with vintage amps',
      asin: { uk: '' },
      fallbackQuery: 'BESIGN Ground Loop Noise Isolator'
    },
    'project-debut-carbon-evo': {
      name: 'Pro-Ject Debut Carbon EVO Turntable',
      shortName: 'Pro-Ject Debut Carbon EVO',
      brand: 'Pro-Ject',
      category: 'turntable',
      tagline: 'Damped TPE-isolated belt-drive turntable ideal for Sonos Five & Port line-in',
      asin: { uk: '' },
      fallbackQuery: 'Pro-Ject Debut Carbon EVO'
    },
    'netgear-5port-switch': {
      name: 'NETGEAR 5-Port Gigabit Unmanaged Ethernet Switch (GS305)',
      shortName: 'NETGEAR GS305 Switch',
      brand: 'NETGEAR',
      category: 'networking',
      tagline: 'Rock-solid wired Gigabit switch eliminating Sonos soundbar Wi-Fi dropouts',
      asin: { uk: '' },
      fallbackQuery: 'NETGEAR GS305 5 Port Gigabit Switch'
    },
    'cat6-flat-ethernet': {
      name: 'Cat 6 Flat Ethernet Cable',
      shortName: 'Cat 6 Flat Ethernet Cable',
      brand: 'Networking',
      category: 'networking',
      tagline: 'Low-profile shielded cable routing cleanly behind media units to hardwire Sonos',
      asin: { uk: '' },
      fallbackQuery: 'Cat6 Flat Ethernet Cable'
    },
    'mantlemount-mm540': {
      name: 'MantleMount MM540 Pull-Down Above-Fireplace TV Mount',
      shortName: 'MantleMount MM540',
      brand: 'MantleMount',
      category: 'mount',
      tagline: 'Drops TV and soundbar down to seated eye & ear level with heat-sensing handles',
      asin: { uk: '' },
      fallbackQuery: 'MantleMount MM540 Pull Down TV Mount'
    },
    'mantlemount-soundbar-bracket': {
      name: 'MantleMount Universal Soundbar Attachment Bracket',
      shortName: 'MantleMount Soundbar Adapter',
      brand: 'MantleMount',
      category: 'mount',
      tagline: 'Secures Sonos Arc or Beam beneath a MantleMount with safe vertical clearance',
      asin: { uk: '' },
      fallbackQuery: 'MantleMount Soundbar Attachment'
    },
    'sanus-tv-riser-stand': {
      name: 'Sanus Universal Tabletop TV Riser Stand',
      shortName: 'Sanus Tabletop TV Riser',
      brand: 'Sanus',
      category: 'stand',
      tagline: 'Raises low-slung TV screens 4–6 inches so Sonos soundbars never block the bezel',
      asin: { uk: '' },
      fallbackQuery: 'Sanus Tabletop TV Stand Riser'
    },
    'echogear-soundbar-mount': {
      name: 'ECHOGEAR Universal Soundbar TV Mount',
      shortName: 'ECHOGEAR Soundbar Mount',
      brand: 'ECHOGEAR',
      category: 'mount',
      tagline: 'Adjustable depth brackets accommodating curved TVs and deep rear panels',
      asin: { uk: '' },
      fallbackQuery: 'ECHOGEAR Universal Soundbar Mount'
    },
    'spl-sound-meter': {
      name: 'Digital Sound Level Meter (C-Weighted SPL Meter)',
      shortName: 'Digital SPL Meter',
      brand: 'Acoustic',
      category: 'tool',
      tagline: 'Accurate C-weighted dB meter for level-matching single or dual Sonos Subs',
      asin: { uk: '' },
      fallbackQuery: 'Digital Sound Level Meter C Weighted SPL'
    },
    'svs-sb1000-pro': {
      name: 'SVS SB-1000 Pro Sealed Subwoofer',
      shortName: 'SVS SB-1000 Pro',
      brand: 'SVS',
      category: 'subwoofer',
      tagline: 'Compact 12" sealed active sub pairing directly with Sonos Amp sub-out RCA',
      asin: { uk: '' },
      fallbackQuery: 'SVS SB-1000 Pro Subwoofer'
    },
    'dynamat-dynabox': {
      name: 'Dynamat DynaBox In-Ceiling Speaker Enclosure',
      shortName: 'Dynamat DynaBox Backbox',
      brand: 'Dynamat',
      category: 'accessory',
      tagline: 'Acoustic retro-fit ceiling backbox preventing upstairs sound bleed & bass loss',
      asin: { uk: '' },
      fallbackQuery: 'Dynamat DynaBox Speaker Enclosure'
    },
    'direct-burial-speaker-wire': {
      name: '14AWG Outdoor Direct Burial Speaker Wire (100ft)',
      shortName: '14AWG Outdoor Speaker Wire',
      brand: 'GearIT',
      category: 'accessory',
      tagline: 'UV- and moisture-resistant CL3 copper cable for Sonos Amp outdoor speaker runs',
      asin: { uk: '' },
      fallbackQuery: '14AWG Outdoor Direct Burial Speaker Wire'
    },
    'elite-screens-at-screen': {
      name: 'Elite Screens Acoustically Transparent 4K Projector Screen',
      shortName: 'Elite Screens AT Screen',
      brand: 'Elite Screens',
      category: 'cinema',
      tagline: 'Woven acoustic projection screen letting sound pass cleanly with minimal HF loss',
      asin: { uk: '' },
      fallbackQuery: 'Elite Screens Acoustically Transparent Screen'
    },
    'granite-subwoofer-plinth': {
      name: 'Granite Subwoofer Isolation Plinth (30x30 cm)',
      shortName: 'Granite Sub Isolation Plinth',
      brand: 'Acoustic',
      category: 'isolation',
      tagline: 'High-mass stone base stabilizing Sonos Sub Mini on thick pile carpet',
      asin: { uk: '' },
      fallbackQuery: 'Granite Subwoofer Isolation Plinth'
    },
    'furniture-sofa-risers': {
      name: 'Heavy-Duty Low-Profile Furniture Sofa Risers',
      shortName: 'Low-Profile Sofa Risers',
      brand: 'Slipstick',
      category: 'accessory',
      tagline: 'Adds 1–2 inches of under-couch clearance so Sonos Sub slides flat underneath',
      asin: { uk: '' },
      fallbackQuery: 'Low Profile Furniture Sofa Risers Heavy Duty'
    }
  };

  // ===========================================================================
  // GEO-DETECTION & STORE SELECTION (OneLink-Safe)
  // ===========================================================================
  function detectBrowserStore() {
    try {
      const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
      const lang = (navigator.language || '').toLowerCase();
      if (tz.startsWith('europe/london') || lang === 'en-gb') return 'uk';
      if (tz.startsWith('america/toronto') || tz.startsWith('america/vancouver') || tz.startsWith('america/edmonton') || tz.startsWith('america/winnipeg') || tz.startsWith('america/halifax') || lang === 'en-ca' || lang === 'fr-ca') return 'ca';
      if (tz.startsWith('america/') || tz.startsWith('pacific/honolulu') || lang === 'en-us') return 'us';
      if (tz.startsWith('europe/berlin') || lang.startsWith('de')) return 'de';
      if (tz.startsWith('europe/paris') || lang.startsWith('fr')) return 'fr';
      if (tz.startsWith('europe/madrid') || lang === 'es-es') return 'es';
      if (tz.startsWith('europe/rome') || lang.startsWith('it')) return 'it';
      if (tz.startsWith('australia/') || lang === 'en-au') return 'au';
    } catch (_) {}
    return AFFILIATE_CONFIG.defaultStore;
  }

  function getActiveStoreKey() {
    try {
      const saved = window.localStorage.getItem(AFFILIATE_CONFIG.storageKey);
      if (saved && AFFILIATE_CONFIG.stores[saved]) return saved;
    } catch (_) {}

    // Commission-safe auto geo-routing: only auto-switch away from UK if that
    // international store has a configured Associate tag. Otherwise keep UK so
    // Amazon OneLink handles cross-border redirection without losing attribution.
    const detected = detectBrowserStore();
    const detectedStore = AFFILIATE_CONFIG.stores[detected];
    if (detectedStore && detectedStore.tag) {
      return detected;
    }
    return AFFILIATE_CONFIG.defaultStore;
  }

  function setActiveStoreKey(storeKey) {
    if (!AFFILIATE_CONFIG.stores[storeKey]) return;
    try {
      window.localStorage.setItem(AFFILIATE_CONFIG.storageKey, storeKey);
    } catch (_) {}
    hydrateAffiliateLinks(document);
    updateRegionSelectorUI();
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'store_region_changed', {
        amazon_store: storeKey,
        page_path: window.location.pathname
      });
    }
    // Re-run homepage calculator if present so dynamic links refresh immediately
    if (typeof window.runCalculator === 'function') {
      try { window.runCalculator(); } catch (_) {}
    }
  }

  function getActiveStore() {
    return AFFILIATE_CONFIG.stores[getActiveStoreKey()] || AFFILIATE_CONFIG.stores.uk;
  }

  // ===========================================================================
  // DIRECT /dp/<ASIN> URL BUILDER
  // ===========================================================================
  function resolveAsin(product, variant, storeKey) {
    if (!product) return '';
    const vKey = variant && product.variants && product.variants[variant] ? variant : (product.variants ? 'black' : null);
    if (vKey && product.variants[vKey] && product.variants[vKey].asin) {
      const vAsin = product.variants[vKey].asin;
      return vAsin[storeKey] || vAsin.uk || vAsin.us || '';
    }
    if (product.asin) {
      return product.asin[storeKey] || product.asin.uk || product.asin.us || '';
    }
    return '';
  }

  function buildAffiliateUrl(productId, variant, storeOverride) {
    const product = PRODUCTS[productId];
    const storeKey = storeOverride || getActiveStoreKey();
    const store = AFFILIATE_CONFIG.stores[storeKey] || AFFILIATE_CONFIG.stores.uk;
    const effectiveTag = store.tag || AFFILIATE_CONFIG.stores.uk.tag;

    if (!product) {
      return `https://${store.domain}/?tag=${encodeURIComponent(effectiveTag)}`;
    }

    // Prefer official Amazon SiteStripe directUrl (handles OneLink cross-border routing natively)
    if (product.directUrl && (storeKey === 'uk' || !store.tag)) {
      return product.directUrl;
    }

    const asin = resolveAsin(product, variant, storeKey);
    if (asin && /^[A-Z0-9]{10}$/.test(asin)) {
      return `https://${store.domain}/dp/${asin}?tag=${encodeURIComponent(effectiveTag)}`;
    }

    // Safe fallback if accessory ASIN is not yet populated (prevents 404 dog pages)
    const colorSuffix = (variant === 'white' && product.hasColorVariants) ? ' White' : '';
    const query = (product.fallbackQuery || product.name) + colorSuffix;
    return `https://${store.domain}/s?k=${encodeURIComponent(query)}&tag=${encodeURIComponent(effectiveTag)}`;
  }

  // ===========================================================================
  // DOM HYDRATION & REGION SWITCHER UI
  // ===========================================================================
  function hydrateAffiliateLinks(root) {
    const scope = root || document;
    const store = getActiveStore();
    const links = scope.querySelectorAll('a[data-product]');
    links.forEach(function (a) {
      const productId = a.getAttribute('data-product');
      const variant = a.getAttribute('data-variant') || '';
      const url = buildAffiliateUrl(productId, variant, store.key);
      a.setAttribute('href', url);
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'sponsored nofollow noopener');
    });
  }

  function injectRegionSwitcher() {
    if (document.getElementById('ssg-region-select')) return;
    const banner = document.querySelector('body > div.bg-slate-100');
    if (!banner) return;

    banner.classList.add('flex', 'flex-wrap', 'items-center', 'justify-center', 'gap-x-3', 'gap-y-1');

    const wrap = document.createElement('span');
    wrap.className = 'inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-700';

    const label = document.createElement('label');
    label.setAttribute('for', 'ssg-region-select');
    label.className = 'text-slate-500 font-medium';
    label.textContent = 'Store:';

    const select = document.createElement('select');
    select.id = 'ssg-region-select';
    select.setAttribute('aria-label', 'Select Amazon store region');
    select.className = 'bg-white border border-slate-300 rounded px-1.5 py-0.5 text-[11px] font-semibold text-slate-800 cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500';

    Object.keys(AFFILIATE_CONFIG.stores).forEach(function (key) {
      const s = AFFILIATE_CONFIG.stores[key];
      const opt = document.createElement('option');
      opt.value = key;
      opt.textContent = `${s.flag} ${s.label}`;
      select.appendChild(opt);
    });

    select.value = getActiveStoreKey();
    select.addEventListener('change', function () {
      setActiveStoreKey(select.value);
    });

    wrap.appendChild(label);
    wrap.appendChild(select);
    banner.appendChild(wrap);
  }

  function updateRegionSelectorUI() {
    const sel = document.getElementById('ssg-region-select');
    if (sel) sel.value = getActiveStoreKey();
  }

  // ===========================================================================
  // GA4 OUTBOUND AFFILIATE CLICK TRACKING
  // ===========================================================================
  document.addEventListener('click', function (e) {
    const link = e.target && e.target.closest ? e.target.closest('a[data-product], a[href*="amazon."], a[href*="link.amazon"]') : null;
    if (!link) return;

    const productId = link.getAttribute('data-product') || 'untagged';
    const product = PRODUCTS[productId];
    const variant = link.getAttribute('data-variant') || 'default';
    const placement = link.getAttribute('data-placement') || 'inline';
    const href = link.getAttribute('href') || '';
    const store = getActiveStore();

    const linkType = href.indexOf('link.amazon/') !== -1
      ? 'sitestripe_direct'
      : (href.indexOf('/dp/') !== -1 ? 'direct_asin' : 'search_fallback');

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'affiliate_click', {
        product_id: productId,
        product_name: product ? product.name : (link.textContent || '').trim().slice(0, 80),
        product_brand: product ? product.brand : 'Unknown',
        product_category: product ? product.category : 'other',
        product_variant: variant,
        placement: placement,
        amazon_store: store.key,
        link_type: linkType,
        page_path: window.location.pathname,
        link_url: href
      });
    }
  });

  // ===========================================================================
  // UK GDPR / PECR COOKIE CONSENT MANAGER (Google Consent Mode v2)
  // ===========================================================================
  const CONSENT_KEY = 'ssg_cookie_consent';

  function getSavedConsent() {
    try {
      return window.localStorage.getItem(CONSENT_KEY);
    } catch (_) {
      return null;
    }
  }

  function applyGtagConsent(state) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: state === 'granted' ? 'granted' : 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  function saveConsent(state) {
    try {
      window.localStorage.setItem(CONSENT_KEY, state);
    } catch (_) {}
    applyGtagConsent(state);
    const banner = document.getElementById('ssg-cookie-banner');
    if (banner) banner.remove();
  }

  function showCookieBanner() {
    if (document.getElementById('ssg-cookie-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'ssg-cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie and privacy preferences');
    banner.className = 'fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 bg-slate-900 text-white border border-slate-700 rounded-2xl p-4 sm:p-5 shadow-2xl space-y-3';
    banner.innerHTML = `
      <div class="space-y-1">
        <p class="text-xs font-bold uppercase tracking-wider text-amber-400">Privacy &amp; Cookie Settings</p>
        <p class="text-xs text-slate-300 leading-relaxed">
          We keep analytics cookies <strong>off by default</strong>. Opt in to help us measure which acoustic guides and calculators are most helpful. Affiliate links never set tracking cookies on this site.
          <a href="/privacy.html" class="underline text-amber-400 hover:text-amber-300">Privacy Policy</a>
        </p>
      </div>
      <div class="flex items-center justify-end gap-2 pt-1">
        <button type="button" id="ssg-consent-deny" class="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-colors cursor-pointer">
          Essential Only
        </button>
        <button type="button" id="ssg-consent-accept" class="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer shadow-sm">
          Accept Analytics
        </button>
      </div>
    `;
    document.body.appendChild(banner);
    document.getElementById('ssg-consent-accept').addEventListener('click', function () { saveConsent('granted'); });
    document.getElementById('ssg-consent-deny').addEventListener('click', function () { saveConsent('denied'); });
  }

  function initConsent() {
    const saved = getSavedConsent();
    if (saved === 'granted' || saved === 'denied') {
      applyGtagConsent(saved);
    } else {
      showCookieBanner();
    }
  }

  window.SoundstageConsent = {
    open: showCookieBanner,
    getStatus: getSavedConsent,
    accept: function () { saveConsent('granted'); },
    deny: function () { saveConsent('denied'); }
  };

  // Expose public API for homepage Calculator / interactive widgets
  window.SoundstageCatalog = {
    CONFIG: AFFILIATE_CONFIG,
    PRODUCTS: PRODUCTS,
    buildUrl: buildAffiliateUrl,
    getProduct: function (id) { return PRODUCTS[id] || null; },
    getActiveStore: getActiveStore,
    getActiveStoreKey: getActiveStoreKey,
    setActiveStore: setActiveStoreKey,
    hydrate: hydrateAffiliateLinks
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      injectRegionSwitcher();
      hydrateAffiliateLinks(document);
      initConsent();
    });
  } else {
    injectRegionSwitcher();
    hydrateAffiliateLinks(document);
    initConsent();
  }
})(window, document);
