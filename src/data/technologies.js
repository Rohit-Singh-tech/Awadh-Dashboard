export const TECH_CATEGORIES = [
  { id: 'all', label: 'All Technologies' },
  { id: 'agri-soil', label: 'Agriculture & Soil' },
  { id: 'water-irrigation', label: 'Water & Irrigation' },
  { id: 'iot-gateways', label: 'IoT, BLE & Industrial' },
  { id: 'livestock-env', label: 'Livestock & Environment' },
  { id: 'tracking-ai', label: 'Tracking & AI' },
];

export const TECHNOLOGIES = [
  {
    id: 'digital-entomology',
    name: 'Digital Entomology',
    category: 'agri-soil',
    categoryLabel: 'Agriculture & Soil',
    image: '/devices/real-digital-entomology.jpg',
    url: 'https://staging.d6v0gzjd284f1.amplifyapp.com',
    shortDescription:
      'AI-powered automated insect pest trapping and image-based species identification system for real-time crop protection.',
  },
  {
    id: 'data-logger',
    name: 'Data Logger',
    category: 'iot-gateways',
    categoryLabel: 'IoT, BLE & Industrial',
    image: '/devices/site-data-logger.png',
    url: 'https://datalogger-smoky.vercel.app/',
    shortDescription:
      'Rugged multi-channel environmental and industrial telemetry logger with continuous offline storage and cloud sync.',
  },
  {
    id: 'rain-gauge',
    name: 'Rain Gauge',
    category: 'water-irrigation',
    categoryLabel: 'Water & Irrigation',
    image: '/devices/site-rain-gauge.png',
    url: 'https://arg-eosin-gamma.vercel.app/',
    shortDescription:
      'Automated IoT tipping-bucket precipitation sensor providing high-precision rainfall intensity and weather alerts.',
  },
  {
    id: 'cow-health',
    name: 'Cow Health Monitoring System',
    category: 'livestock-env',
    categoryLabel: 'Livestock & Environment',
    image: '/devices/site-cow-health.png',
    url: 'https://cowdashboard.vercel.app/',
    shortDescription:
      'Gateway-less smart wearable collar and livestock analytics platform tracking cattle activity, rumination, and vitals.',
  },
  {
    id: 'aviear',
    name: 'AviEar',
    category: 'livestock-env',
    categoryLabel: 'Livestock & Environment',
    image: '/devices/site-aviear.png',
    url: 'https://aviear-q9hw.vercel.app/',
    shortDescription:
      'Solar-powered low-power bio-acoustic edge node for real-time avian biodiversity monitoring and bird species recognition.',
  },
  {
    id: 'atrh',
    name: 'ATRH',
    category: 'livestock-env',
    categoryLabel: 'Livestock & Environment',
    image: '/devices/site-atrh.png',
    url: 'https://atrh-two-teal.vercel.app/',
    shortDescription:
      'Precision Air Temperature and Relative Humidity telemetry node engineered inside a weatherproof radiation shield.',
  },
  {
    id: 'ble-gateway',
    name: 'BLE Gateway',
    category: 'iot-gateways',
    categoryLabel: 'IoT, BLE & Industrial',
    image: '/devices/site-ble-gateway.png',
    url: 'https://blegateway.vercel.app/',
    shortDescription:
      'Long-range Bluetooth Low Energy gateway bridging 100+ field sensor nodes to cloud dashboards via Wi-Fi and GSM.',
  },
  {
    id: 'flow-sensor',
    name: 'Water and Air Flow Sensor',
    category: 'water-irrigation',
    categoryLabel: 'Water & Irrigation',
    image: '/devices/site-flow-sensor.png',
    url: 'https://ultrasonic-5jhe.vercel.app/',
    shortDescription:
      'Solid-state ultrasonic anemometer and water flow sensing unit delivering drift-free velocity and discharge telemetry.',
  },
  {
    id: 'ambitag',
    name: 'Ambitag and AmbiTag Blue',
    category: 'tracking-ai',
    categoryLabel: 'Tracking & AI',
    image: '/devices/site-ambitag.png',
    url: 'https://ambitag-jb4b.vercel.app/',
    shortDescription:
      'India’s indigenous USB and BLE cold-chain temperature logger safeguarding vaccines, perishables, and pharmaceuticals.',
  },
  {
    id: 'modview',
    name: 'Modview',
    category: 'iot-gateways',
    categoryLabel: 'IoT, BLE & Industrial',
    image: '/devices/site-modview.png',
    url: 'https://modview-h812.vercel.app/',
    shortDescription:
      'Industrial Modbus RS-485 visualization, diagnostics, and telemetry gateway for seamless PLC and sensor monitoring.',
  },
  {
    id: 'soil-spectra',
    name: 'Optical Soil Quality & Soil Spectra',
    category: 'agri-soil',
    categoryLabel: 'Agriculture & Soil',
    image: '/devices/site-soil-spectra.png',
    url: 'https://soil-utqh.vercel.app/',
    shortDescription:
      'In-situ optical spectroscopy probe measuring soil NPK, organic carbon, pH, moisture, and electrical conductivity instantly.',
  },
  {
    id: 'water-irrigation',
    name: 'Water Irrigation Control System',
    category: 'water-irrigation',
    categoryLabel: 'Water & Irrigation',
    image: '/devices/site-water-irrigation.jpg',
    url: 'https://awd-hazel.vercel.app/',
    shortDescription:
      'Automated Alternate Wetting and Drying (AWD) paddy irrigation controller conserving water and reducing methane emissions.',
  },
  {
    id: 'rotten-onion',
    name: 'Rotten Onion Monitor',
    category: 'agri-soil',
    categoryLabel: 'Agriculture & Soil',
    image: '/devices/site-rotten-onion.png',
    url: 'https://onion-nzwa.vercel.app/',
    shortDescription:
      'Smart post-harvest storage VOC gas and microclimate sensor detecting early onion spoilage to curb warehouse losses.',
  },
  {
    id: 'air-sense',
    name: 'Air Sense, CO2 & Poultry Health System',
    category: 'livestock-env',
    categoryLabel: 'Livestock & Environment',
    image: '/devices/site-air-sense.png',
    url: 'https://airsense-pxs6.vercel.app/',
    shortDescription:
      'NDIR CO₂ and multi-gas environmental monitor safeguarding poultry houses, greenhouses, and indoor air quality.',
  },
  {
    id: 'water-quality',
    name: 'Water Quality Monitoring System (IQUA)',
    category: 'water-irrigation',
    categoryLabel: 'Water & Irrigation',
    image: '/devices/site-water-quality.jpg',
    url: 'https://iqua.vercel.app/',
    shortDescription:
      'Real-time optical DO, BOD, COD, pH, and chlorine sensing station for rivers, reservoirs, and treatment compliance.',
  },
  {
    id: 'asset-tracking',
    name: 'Asset Tracking',
    category: 'tracking-ai',
    categoryLabel: 'Tracking & AI',
    image: '/devices/site-asset-tracking.jpg',
    url: 'https://assettracking.vercel.app/',
    shortDescription:
      'Smart BLE and GPS industrial asset tracking tags providing real-time indoor/outdoor location visibility and geo-fencing.',
  },
  {
    id: 'robokit',
    name: 'BLE Dev Board, Grove Shield & Robokit',
    category: 'iot-gateways',
    categoryLabel: 'IoT, BLE & Industrial',
    image: '/devices/site-robokit.png',
    url: 'https://robotickit.vercel.app/',
    shortDescription:
      'Modular CPS Labs hardware kit combining a custom BLE dev board, plug-and-play Grove shield, and robotics chassis.',
  },
  {
    id: 'trolley-weighment',
    name: 'Automatic Trolley Tracking & Weighment System',
    category: 'tracking-ai',
    categoryLabel: 'Tracking & AI',
    image: '/devices/trolley-weighment.svg',
    url: null,
    shortDescription:
      'Automated RFID-enabled load-cell weighment and agricultural trolley tracking platform for transparent mandi & mill operations.',
  },
  {
    id: 'liquidation-tracker',
    name: 'Liquidation Tracker',
    category: 'tracking-ai',
    categoryLabel: 'Tracking & AI',
    image: '/devices/liquidation-tracker.svg',
    url: 'https://chatbot-9wvh.vercel.app/',
    shortDescription:
      'Conversational WhatsApp inventory bot and automated stock liquidation tracker streamlining real-time dispatch workflows.',
  },
];
