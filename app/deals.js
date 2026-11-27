// Deal data for the Black Friday Deal Finder.
// Every price below was read by the builder on 27 Nov 2026 from the deals
// source named in the last field of each row. Nothing here is invented:
// sale price and usual price are exactly what that source listed.
// Sources: 0 = Redmond Pie roundup, 1 = Benzinga via TradingView,
// 2 = 9to5Toys (Best Buy main event), 3 = Daily Fox News (Amazon roundup).
// Row: [product name, store, category, sale price USD, usual price USD, source]

export const SOURCES = [
  {
    id: 0,
    name: 'Redmond Pie',
    article: 'Black Friday 2026: Here Are 100+ Best Deals In Tech',
    url: 'https://www.redmondpie.com/black-friday-2026-here-are-100-best-deals-in-tech/',
    readAt: '27 Nov 2026, 16:10 WIB',
  },
  {
    id: 1,
    name: 'Benzinga via TradingView',
    article: 'Black Friday 2026 Tech Deals: AirPods Pro 3 for $149, 65-Inch TVs for $228 and Laptops Under $450',
    url: 'https://www.tradingview.com/news/benzinga:4abf2922c094b:0-black-friday-2026-tech-deals-airpods-pro-3-for-149-65-inch-tvs-for-228-and-laptops-under-450-at-major-retailers/',
    readAt: '27 Nov 2026, 16:15 WIB',
  },
  {
    id: 2,
    name: '9to5Toys',
    article: 'Best Buy main event Black Friday sale now live!',
    url: 'https://9to5toys.com/2026/11/26/best-buy-main-event-black-friday-sale-now-live/',
    readAt: '27 Nov 2026, 16:15 WIB',
  },
  {
    id: 3,
    name: 'Daily Fox News',
    article: "Amazon's 51 Best Black Friday Tech Deals on TVs, Laptops, Headphones, and More",
    url: 'https://dailyfoxnews.com/news/43865/shoppers-assemble-amazon-s-51-best-black-friday-tech-deals-on-tvs-laptops',
    readAt: '27 Nov 2026, 16:15 WIB',
  },
];

export const CHECKED_DATE = '27 Nov 2026';

export const STORES = ['Amazon', 'Walmart', 'Best Buy', 'Target'];

export const CATEGORIES = [
  'TVs',
  'Laptops',
  'Headphones',
  'Phones',
  'Tablets',
  'Smart Home',
  'Gaming',
  'Wearables',
  'Kitchen',
  'Storage',
  'Cameras',
  'Accessories',
];

export const DEALS = [
  // TVs
  ['Samsung 65" The Frame QLED 4K TV', 'Amazon', 'TVs', 997, 1400, 0],
  ['Hisense 65" U6 Pro Mini-LED 4K Fire TV', 'Amazon', 'TVs', 530, 1100, 3],
  ['Hisense 85" E7 Mini-LED 4K TV', 'Amazon', 'TVs', 850, 1200, 3],
  ['Insignia 50" F50 Series 4K TV', 'Amazon', 'TVs', 149, 300, 0],
  ['Roku 32" Select Series Smart TV (2026)', 'Amazon', 'TVs', 99, 180, 0],
  ['Roku 50" Select Series 4K TV', 'Amazon', 'TVs', 199, 300, 0],
  ['Amazon Fire TV Stick 4K Max', 'Amazon', 'TVs', 44, 85, 0],
  ['Roku Streaming Stick HD', 'Amazon', 'TVs', 19, 40, 0],
  ['Hisense 65" H5R1 4K Roku TV', 'Walmart', 'TVs', 228, 398, 1],
  ['Insignia 55" QF Series QLED TV', 'Best Buy', 'TVs', 169.99, 399.99, 2],
  ['TCL 65" 4K TV', 'Best Buy', 'TVs', 229.99, 469.99, 1],
  // Laptops
  ['Apple MacBook Neo 13"', 'Amazon', 'Laptops', 599, 699, 0],
  ['Apple MacBook Pro 14" (M6)', 'Amazon', 'Laptops', 1799, 1999, 0],
  ['Apple Mac mini (M6)', 'Amazon', 'Laptops', 779, 900, 0],
  ['Dell 15.6" Laptop (Core 3, 8GB)', 'Amazon', 'Laptops', 399, 514, 0],
  ['Lenovo 14" 2-in-1 Touchscreen Chromebook', 'Amazon', 'Laptops', 330, 510, 3],
  ['HP OmniBook 5 14" OLED Touchscreen Laptop', 'Best Buy', 'Laptops', 449.99, 799.99, 1],
  ['Apple MacBook Pro 14" (M6)', 'Best Buy', 'Laptops', 1749, 1999, 2],
  // Headphones & audio
  ['Apple AirPods Pro 3', 'Amazon', 'Headphones', 149, 249, 0],
  ['Beats Studio Pro', 'Amazon', 'Headphones', 149, 299, 0],
  ['Beats Studio Buds+', 'Amazon', 'Headphones', 89, 170, 0],
  ['Bose QuietComfort Headphones', 'Amazon', 'Headphones', 167, 359, 3],
  ['JBL Tune 730BT Wireless Headphones', 'Amazon', 'Headphones', 50, 90, 3],
  ['Sonos Era 100 Smart Speaker', 'Amazon', 'Headphones', 179, 219, 3],
  ['Sonos Beam Gen 2 Soundbar', 'Amazon', 'Headphones', 339, 500, 0],
  ['Beats Studio Pro', 'Walmart', 'Headphones', 99, 299, 1],
  ['Sony Noise-Canceling Headphones', 'Best Buy', 'Headphones', 169, 398, 1],
  ['Beats Solo 4', 'Target', 'Headphones', 79.99, 199.99, 1],
  ['Bose QuietComfort Headphones', 'Target', 'Headphones', 169.99, 359.99, 1],
  // Phones
  ['Google Pixel 11 Pro (Unlocked)', 'Amazon', 'Phones', 749, 1099, 0],
  ['Samsung Galaxy S26 FE (Unlocked)', 'Amazon', 'Phones', 499, 699, 0],
  ['Google Pixel 10 (Unlocked)', 'Amazon', 'Phones', 593, 793, 0],
  ['Samsung Galaxy Z Flip8 (Unlocked)', 'Amazon', 'Phones', 999, 1199, 0],
  // Tablets
  ['Apple iPad mini (A17 Pro)', 'Amazon', 'Tablets', 799, 900, 0],
  ['Amazon Alexa Tablet 11 (all-new)', 'Amazon', 'Tablets', 219, 380, 0],
  ['Amazon Kindle Paperwhite', 'Target', 'Tablets', 129.99, 199.99, 1],
  // Smart home
  ['Amazon Echo Show 11', 'Amazon', 'Smart Home', 154, 250, 0],
  ['Amazon Echo Show 5', 'Amazon', 'Smart Home', 54, 99, 0],
  ['Ring Battery Doorbell 2K', 'Amazon', 'Smart Home', 38, 100, 0],
  ['iRobot Roomba 105 Robot Vacuum', 'Amazon', 'Smart Home', 139, 300, 0],
  ['roborock Qrevo S Pro Robot Vacuum', 'Amazon', 'Smart Home', 379, 700, 0],
  ['Eero Pro 7 Tri-Band Mesh Wi-Fi 7 (3-Pack)', 'Amazon', 'Smart Home', 599, 800, 0],
  // Gaming
  ['Meta Quest 3S 128GB VR Headset', 'Amazon', 'Gaming', 297, 350, 0],
  ['Nintendo Switch 2 + Mario Kart World Bundle', 'Amazon', 'Gaming', 499, 599, 0],
  ['PlayStation DualSense Wireless Controller', 'Amazon', 'Gaming', 54, 75, 0],
  ['Xbox Wireless Controller', 'Amazon', 'Gaming', 49, 70, 0],
  ['Logitech G29 Racing Wheel + Pedals', 'Amazon', 'Gaming', 189, 300, 0],
  ['EA Sports FC 27 (PS5)', 'Amazon', 'Gaming', 29, 70, 0],
  ['NBA 2K27 (PS5)', 'Target', 'Gaming', 29.99, 67.99, 1],
  // Wearables
  ['Apple Watch Ultra 3', 'Amazon', 'Wearables', 510, 649, 0],
  ['Apple Watch SE 3 GPS 40mm', 'Amazon', 'Wearables', 179, 250, 0],
  ['Samsung Galaxy Watch 8 40mm', 'Amazon', 'Wearables', 199, 299, 0],
  ['Oura Ring 5 Smart Ring', 'Amazon', 'Wearables', 299, 399, 0],
  ['Meta Ray-Ban Gen 2 Wayfarer AI Glasses', 'Amazon', 'Wearables', 284, 379, 0],
  // Kitchen
  ['Instant Pot Duo 6 Qt 7-in-1 Pressure Cooker', 'Amazon', 'Kitchen', 59, 109, 0],
  ['Dyson Airwrap i.d.', 'Amazon', 'Kitchen', 499, 710, 0],
  ['Shark FlexStyle Air Multi-Styler', 'Amazon', 'Kitchen', 199, 350, 0],
  // Storage
  ['Samsung 9100 PRO 1TB SSD', 'Amazon', 'Storage', 209, 339, 0],
  ['SanDisk 1TB Extreme Portable SSD', 'Amazon', 'Storage', 198, 300, 0],
  // Cameras
  ['Insta360 X5 8K 360 Action Camera', 'Amazon', 'Cameras', 439, 549, 0],
  // Accessories
  ['Anker Laptop Power Bank 25,000mAh', 'Amazon', 'Accessories', 91, 135, 0],
  ['Apple Magic Mouse (White)', 'Amazon', 'Accessories', 59, 80, 0],
];
