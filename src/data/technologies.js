export const TECH_CATEGORIES = [
  { id: 'all', label: 'All Technologies' },
  { id: 'agri-soil', label: 'Agriculture, Soil & Post-Harvest' },
  { id: 'weather-water', label: 'Weather, Air & Water' },
  { id: 'livestock-wildlife', label: 'Livestock, Poultry & Wildlife' },
  { id: 'iot-embedded', label: 'IoT Infrastructure & Embedded' },
  { id: 'tracking-automation', label: 'Tracking, Cold-Chain & Automation' },
];

export const TECHNOLOGIES = [
  {
    id: 'digital-entomology',
    name: 'Digital Entomology',
    category: 'agri-soil',
    categoryLabel: 'Agriculture, Soil & Post-Harvest',
    image: '/devices/site-digital-entomology.png',
    url: 'https://staging.d6v0gzjd284f1.amplifyapp.com',
    reportUrl: null,
    shortDescription:
      'AI-powered automated insect trapping and image-based species identification system for real-time pest monitoring.',
  },
  {
    id: 'data-logger',
    name: 'Data Logger',
    category: 'iot-embedded',
    categoryLabel: 'IoT Infrastructure & Embedded',
    image: '/devices/site-data-logger.png',
    url: 'https://datalogger-smoky.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1BzfCrraSQ7On7tmipLPplIf6J0lfFrf-IQUa61AkVPE/edit?tab=t.0',
    shortDescription:
      'Rugged multi-channel environmental and industrial telemetry logger with continuous offline storage and cloud sync.',
  },
  {
    id: 'rain-gauge',
    name: 'Rain Gauge',
    category: 'weather-water',
    categoryLabel: 'Weather, Air & Water',
    image: '/devices/site-rain-gauge.png',
    url: 'https://arg-eosin-gamma.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1MulJPBGULOX5SgFX88tclls7aa38p4YZbB3KEk83ZAc/edit?tab=t.0',
    shortDescription:
      'Automated IoT tipping-bucket precipitation sensor providing high-precision rainfall intensity and weather alerts.',
  },
  {
    id: 'cow-health',
    name: 'Cow Health Monitoring System',
    category: 'livestock-wildlife',
    categoryLabel: 'Livestock, Poultry & Wildlife',
    image: '/devices/site-cow-health.png',
    url: 'https://cowdashboard.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1P3EW8M1UVyN-CbwNPvjXz90Rcf3WnA4_/edit',
    shortDescription:
      'Gateway-less smart wearable collar and analytics platform tracking cattle activity, rumination, and vital health signals.',
  },
  {
    id: 'aviear',
    name: 'AviEar',
    category: 'livestock-wildlife',
    categoryLabel: 'Livestock, Poultry & Wildlife',
    image: '/devices/site-aviear.png',
    url: 'https://aviear-q9hw.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/16xfRcA9uJGA3sfDOtpY-YK9p8_6MOBv0Rj-aJ0Srk3g/edit?usp=sharing',
    shortDescription:
      'Solar-powered low-power bio-acoustic edge node for real-time avian biodiversity monitoring and species recognition.',
  },
  {
    id: 'atrh',
    name: 'ATRH',
    category: 'weather-water',
    categoryLabel: 'Weather, Air & Water',
    image: '/devices/site-atrh.png',
    url: 'https://atrh-two-teal.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/10jQo-Z8xC_NY62mVJbeTvugtKky_o-aLDeNf5jXkvws/edit?tab=t.0',
    shortDescription:
      'Precision Air Temperature and Relative Humidity telemetry node engineered inside a weatherproof radiation shield.',
  },
  {
    id: 'ble-gateway',
    name: 'BLE Gateway',
    category: 'iot-embedded',
    categoryLabel: 'IoT Infrastructure & Embedded',
    image: '/devices/site-ble-gateway.png',
    url: 'https://blegateway.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1M9FgXL4DKRcwqYgLMMnp7qYURCKUGZJOgkJTRgWtjFQ/edit?tab=t.0',
    shortDescription:
      'Long-range Bluetooth Low Energy gateway bridging 100+ field sensor nodes to cloud dashboards via Wi-Fi and GSM.',
  },
  {
    id: 'flow-sensor',
    name: 'Ultrasonic Anemometer',
    category: 'weather-water',
    categoryLabel: 'Weather, Air & Water',
    image: '/devices/site-flow-sensor.png',
    url: 'https://ultrasonic-5jhe.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1pUzdl2Xv2qpFexeQ1M7oQh1qbDTwEUfDdCcmZGvaqX4/edit?tab=t.0',
    shortDescription:
      'Solid-state two-axis ultrasonic time-of-flight meteorological instrument measuring real-time wind speed and wind direction with no moving parts.',
  },
  {
    id: 'ambitag',
    name: 'Ambitag and AmbiTag Blue',
    category: 'tracking-automation',
    categoryLabel: 'Tracking, Cold-Chain & Automation',
    image: '/devices/site-ambitag.png',
    url: 'https://ambitag-jb4b.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1aXO6qoLj8C6ny77S4gYHFWca5s8deQ0GEjJr602abds/edit?usp=sharing',
    shortDescription:
      'Indigenous USB and BLE cold-chain temperature logger safeguarding vaccines, perishables, and temperature-sensitive cargo.',
  },
  {
    id: 'modview',
    name: 'Modview',
    category: 'iot-embedded',
    categoryLabel: 'IoT Infrastructure & Embedded',
    image: '/devices/site-modview.png',
    url: 'https://modview-h812.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/19Q3EtybxSQHS8zG2YYFdxdC2PKRVRgJ6s4qw9rBB4KU/edit?tab=t.0',
    shortDescription:
      'Industrial Modbus RS-485 visualization, diagnostics, and telemetry gateway for seamless PLC and sensor monitoring.',
  },
  {
    id: 'soil-spectra',
    name: 'Optical Soil Quality & Soil Spectra',
    category: 'agri-soil',
    categoryLabel: 'Agriculture, Soil & Post-Harvest',
    image: '/devices/site-soil-spectra.png',
    url: 'https://soil-utqh.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1o0KOQ_jv_JKnPPsrsUwH9AVM4Q0TkKst/edit?usp=sharing&ouid=111154171246392789483&rtpof=true&sd=true',
    shortDescription:
      'In-situ optical spectroscopy probe measuring soil NPK, organic carbon, pH, moisture, and electrical conductivity instantly.',
  },
  {
    id: 'water-irrigation',
    name: 'Water Irrigation Control System',
    category: 'agri-soil',
    categoryLabel: 'Agriculture, Soil & Post-Harvest',
    image: '/devices/site-water-irrigation.png',
    url: 'https://awd-hazel.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1jUAGxDGDjGU8ivIFkfaixPM_h48Wq149OWNNKoqEXYc/edit?tab=t.0',
    shortDescription:
      'Automated Alternate Wetting and Drying (AWD) water control unit conserving water and optimizing moisture schedules.',
  },
  {
    id: 'rotten-onion',
    name: 'Rotten Onion Monitor',
    category: 'agri-soil',
    categoryLabel: 'Agriculture, Soil & Post-Harvest',
    image: '/devices/site-rotten-onion.png',
    url: 'https://onion-nzwa.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1ACuS9F5ENsFYrIlzFHg0lf-AoKbsZK_IS4a-ktYkTYo/edit?tab=t.0',
    shortDescription:
      'Smart post-harvest storage VOC gas and microclimate sensor detecting early spoilage to prevent warehouse losses.',
  },
  {
    id: 'air-sense',
    name: 'Air Sense, CO2 & Poultry Health System',
    category: 'livestock-wildlife',
    categoryLabel: 'Livestock, Poultry & Wildlife',
    image: '/devices/site-air-sense.png',
    url: 'https://airsense-pxs6.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1kF7WtVeRs7cNf7ocShirXrNf0MLB9WdX/edit',
    shortDescription:
      'NDIR CO₂ and multi-gas environmental monitor safeguarding enclosed enclosures, greenhouses, and indoor air quality.',
  },
  {
    id: 'water-quality',
    name: 'Water Quality Monitoring System (IQUA)',
    category: 'weather-water',
    categoryLabel: 'Weather, Air & Water',
    image: '/devices/site-water-quality.jpg',
    url: 'https://iqua.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1JVxzzF_rNcksVmEodnFwy2BUU6rPwfSI/edit',
    shortDescription:
      'Real-time optical DO, BOD, COD, pH, and chlorine sensing station for rivers, reservoirs, and treatment compliance.',
  },
  {
    id: 'asset-tracking',
    name: 'Asset Tracking',
    category: 'tracking-automation',
    categoryLabel: 'Tracking, Cold-Chain & Automation',
    image: '/devices/site-asset-tracking.png',
    url: 'https://assettracking.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1ObT4f38ooCiUErp-aKWVMW_dQAADtGdvydQPBrxuP5k/edit?tab=t.0',
    shortDescription:
      'Smart BLE and GPS industrial asset tracking tags providing real-time indoor/outdoor location visibility and geo-fencing.',
  },
  {
    id: 'robokit',
    name: 'BLE Dev Board, Grove Shield & Robokit',
    category: 'iot-embedded',
    categoryLabel: 'IoT Infrastructure & Embedded',
    image: '/devices/site-robokit.png',
    url: 'https://robotickit.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1nkY-Je_6GfCQibEziEJqUq7SJbYUjAClSyWe0LM_80Y/edit?tab=t.0',
    shortDescription:
      'Modular embedded hardware kit combining a custom BLE dev board, plug-and-play Grove shield, and robotics chassis.',
  },
  {
    id: 'trolley-weighment',
    name: 'Automatic Trolley Tracking & Weighment System',
    category: 'tracking-automation',
    categoryLabel: 'Tracking, Cold-Chain & Automation',
    image: '/devices/trolley-weighment.svg',
    url: null,
    reportUrl: null,
    shortDescription:
      'Automated RFID-enabled load-cell weighment and trolley tracking platform for transparent logistics and mill operations.',
  },
  {
    id: 'liquidation-tracker',
    name: 'Liquidation Tracker',
    category: 'tracking-automation',
    categoryLabel: 'Tracking, Cold-Chain & Automation',
    image: '/devices/site-liquidation-tracker.png',
    url: 'https://chatbot-9wvh.vercel.app/',
    reportUrl:
      'https://docs.google.com/document/d/1ZHHBooUfg9QI9yoIGr5PMC8zvEjT4dtLnC3uNxupoDc/edit?tab=t.0',
    shortDescription:
      'Conversational WhatsApp inventory bot and automated stock liquidation tracker streamlining real-time dispatch workflows.',
  },
];
