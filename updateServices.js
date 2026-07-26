const fs = require('fs');

let content = fs.readFileSync('lib/data/servicesData.ts', 'utf-8');

// Replace interface
content = content.replace(
  /export interface ServiceData \{\s*title: string;\s*slug: string;\s*image: string;\s*sections: ServiceSection\[\];\s*\}/,
  `export interface ServiceData {
  title: string;
  slug: string;
  bannerImage: string;
  contentImage?: string;
  sections: ServiceSection[];
}`
);

const replacements = {
  'air-freight': { banner: '/Assets/Services/Subsections/Air Freight/banner.png', content: '/Assets/Services/Subsections/Air Freight/s-air.jpg' },
  'ocean-freight': { banner: '/Assets/Services/Subsections/Ocean Freight/banner.jpg', content: '/Assets/Services/Subsections/Ocean Freight/s-ocean.jpg' },
  'road-and-rail-freight': { banner: '/Assets/Services/Subsections/Road and Rail/banner.jpg', content: '/Assets/Services/Subsections/Road and Rail/s-road.png' },
  'buyers-consolidation': { banner: '/Assets/Services/Subsections/Buyers Consolidation/banner.jpg', content: '/Assets/Services/Subsections/Buyers Consolidation/s-buyers.jpg' },
  'intermodal-multimodal-transport': { banner: '/Assets/Services/Subsections/Intermodal and multimodal transports/banner.png', content: '/Assets/Services/Subsections/Intermodal and multimodal transports/s-intermodal.jpg' },
  'trade-fairs-events': { banner: '/Assets/Services/Subsections/trade fares/Banner.jpg' },
  'transportation-management': { banner: '/Assets/Services/Subsections/transportation management/Banner.jpg' },
  'lead-logistics-provider': { banner: '/Assets/Services/Subsections/lead logistics provider/Banner.jpg', content: '/Assets/Services/Subsections/lead logistics provider/s-llp.jpg' },
  'aid-relief-services': { banner: '/Assets/Services/Subsections/aid and relief/Banner.jpg' },
  'customs-brokerage': { banner: '/Assets/Services/Subsections/Custom Clearance/banner.jpg', content: '/Assets/Services/Subsections/Custom Clearance/s-Custom Clearance.jpg' },
  'cross-country-trade': { banner: '/Assets/Services/Subsections/Cross country trade/Banner.jpg', content: '/Assets/Services/Subsections/Cross country trade/s-cross country.jpg' },
  'warehousing-and-distribution': { banner: '/Assets/Services/Subsections/Warehousing/banner.jpg', content: '/Assets/Services/Subsections/Warehousing/s-warehouse.jpg' },
  'customs-clearance': { banner: '/Assets/Services/Subsections/Custom Clearance/banner.jpg', content: '/Assets/Services/Subsections/Custom Clearance/s-Custom Clearance.jpg' },
};

for (const [slug, images] of Object.entries(replacements)) {
  const regex = new RegExp('("' + slug + '": \\{\\s*title: "[^"]+",\\s*slug: "[^"]+",\\s*)image: "[^"]+",');
  const replacementString = '$1bannerImage: "' + images.banner + '"' + (images.content ? ',\n    contentImage: "' + images.content + '",' : ',');
  content = content.replace(regex, replacementString);
}

fs.writeFileSync('lib/data/servicesData.ts', content);
console.log("Updated servicesData.ts");
