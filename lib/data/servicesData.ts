export interface ServiceSection {
  heading?: string;
  paragraphs: string[];
}

export interface ServiceData {
  title: string;
  slug: string;
  bannerImage: string;
  contentImage?: string;
  sections: ServiceSection[];
}

export const servicesData: Record<string, ServiceData> = {
  "air-freight": {
    title: "Air Freight",
    slug: "air-freight",
    bannerImage: "/Assets/Services/Subsections/Air Freight/banner.png",
    contentImage: "/Assets/Services/Subsections/Air Freight/s-air freight.jpg",
    sections: [
      {
        paragraphs: [
          "Air freight parcel delivery is the transfer and shipment of goods via an air carrier, which may be charter or commercial. Such shipments travel out of commercial and passenger aviation gateways to anywhere planes can fly and land."
        ]
      },
      {
        heading: "Types of Air Freight Services",
        paragraphs: [
          "When shipping via air, there are generally two main classifications for cargo consolidation:",
          "• FCL (Full Container Load): In air freight, this refers to booking dedicated space or an entire Unit Load Device (ULD) for your exclusive use. This ensures maximum security, faster transit, and uninterrupted handling for high-volume or sensitive shipments.",
          "• LCL (Less than Container Load): This is standard air consolidation where your goods share space in an aircraft with cargo from other shippers. It is the most cost-effective solution for smaller shipments that still require the speed and reliability of air transit."
        ]
      },
      {
        heading: "The Advantages of Air Freight Shipping",
        paragraphs: [
          "The express shipping options of air freight make it a valuable option for coordinating time sensitive shipments to almost anywhere in the world. This can be particularly advantageous for smaller and mid-sized companies as it allows them to participate in international trade in an expeditious and effective manner. Shipping by air also offers the advantage of a high level of security as airport controls over cargo are tightly managed."
        ]
      },
      {
        heading: "The Expansion of Air Freight Shipping",
        paragraphs: [
          "Used in conjunction with other forms of shipping, like marine, rail and ground, air freight became widely utilized as one of the central delivery options in importing and exporting at the beginning of the Twentieth Century. Growing exponentially as an industry during the expansion of trade networks and markets in the last 40 years, air freight is now regarded as an efficient means to ship nationally and internationally."
        ]
      }
    ]
  },
  
  "ocean-freight": {
    title: "Ocean Freight",
    slug: "ocean-freight",
    bannerImage: "/Assets/Services/Subsections/Ocean Freight/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Ocean Freight/s-ocean.jpg",
    sections: [
      {
        paragraphs: [
          "Ocean freight is the logistics of exporting and importing cargo by shipping lines.",
          "Goods are packed in shipping containers, the freight forwarder books the space or container with the ship agent, cargo is trucked to the shipping line at the port of origin and shipped overseas to the importer at the port of destination. The itinerary can be port-to-port or can include truck pick up and or delivery, door-to-port, port-to-door and door-to-door."
        ]
      },
      {
        heading: "Ocean freight versus air freight",
        paragraphs: [
          "Airfreight is much faster, but more expensive than ocean freight. The size of the cargo will determine the feasibility of airfreight versus ocean freight.",
          "Some cargo is restricted from airfreight so it must be shipped by ocean freight. Perishable cargo may have to travel by air to keep from spoiling during the shipment.",
          "In ocean freight, incoterms - standardized shipping term sheets - determine the shipper and consignee’s contractual obligations and financial responsibilities. Those terms provide guidelines as to which party, between the importer and the exporter, is responsible for the shipping arrangements and assign the liability for each step of of the itinerary, whether it is door-to-door, port-to-port, or door-to-port."
        ]
      }
    ]
  },
  
  "road-and-rail-freight": {
    title: "Road and Rail Freight",
    slug: "road-and-rail-freight",
    bannerImage: "/Assets/Services/Subsections/Road and Rail/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Road and Rail/s-road.png",
    sections: [
      {
        paragraphs: [
          "With a focus on developing its asset led business with integrated logistics infrastructure, including overland haulage, IC Logistics has invested in its own fleet of trucks. This truck fleet:",
          "• Extends our services to remote regions in India\n• Allows for efficient and timely delivery\n• Saves on additional third party costs such as insurance and storage",
          "Road connectivity is a vital part of IC Logistics's integrated supply chain services and logistics solutions. With international expertise in analysis and management of the transport supply chain and reach across India, we deliver cost-effective solutions that meet business transport requirements."
        ]
      },
      {
        heading: "Rail",
        paragraphs: [
          "IC Logistics leverages India's well established rail network - the 5th largest in the world - to optimize the overland transport flow of goods. Our integrated supply chain strategy is to build complimentary railway services linking key road and port corridors.",
          "Rail cargo haulage service by IC Logistics currently consists of hiring rakes and handling dedicated wagon loads. Keeping with our asset ownership strategy, however, ICL shall invest in dedicated rail cargo terminals and have ownership rakes along with the Indian Railways. This will allow us to optimize savings and streamline delivery.",
          "Our overland services are fully integrated with other services such as supply chain consultancy, sea freight, air freight, and warehousing. With a unique balance of service, cost and reach across India, IC Logistics is the preferred road and rail logistical partner for leading multinational parties."
        ]
      }
    ]
  },
  
  "buyers-consolidation": {
    title: "Buyers Consolidation",
    slug: "buyers-consolidation",
    bannerImage: "/Assets/Services/Subsections/Buyers Consolidation/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Buyers Consolidation/s-buyers.jpg",
    sections: [
      {
        paragraphs: [
          "If our customers receive cargo from multiple suppliers, we can consolidate their goods by our consolidation services. Consolidation services organising their supply chain in a leaner and more efficient way."
        ]
      },
      {
        heading: "Optimised utilisation through consolidation",
        paragraphs: [
          "We optimise the utilisation of containers as part of our consolidation services. Dedicated containers are packed and sealed for final delivery at the customer's premises or straight to the end users with our Distribution Centre ByPass Programme.",
          "With our buyer's consolidation services, you will have reliability, less cargo handling and fewer units to handle at your end destination. Buyer's consolidation services give you reduced costs and environmental savings and offer full transparency in a more simplified manner compared to multiple LCL shipments."
        ]
      }
    ]
  },
  
  "intermodal-multimodal-transport": {
    title: "Intermodal & Multimodal Transport",
    slug: "intermodal-multimodal-transport",
    bannerImage: "/Assets/Services/Subsections/Intermodal and multimodal transports/banner.png",
    contentImage: "/Assets/Services/Subsections/Intermodal and multimodal transports/s-intermodal.jpg",
    sections: [
      {
        paragraphs: [
          "Getting the best transit time routing is not the same as getting the best total shipping cost.",
          "To obtain the best routing is not the same as getting the best total shipping cost. Using a combination of different transport carriers is sometimes better to achieve the best total shipping cost for door to door movements. However, it requires more logistics coordination and hands-on involvement. Using a single transport carrier to provide a door to door movement, may achieve the best routing. It requires less logistics coordination and paperwork.",
          "Intermodal is defined as the movement of cargo from origin to destination by several modes of transport where each of these modes have a different transport carrier responsible, each with its own independent contract. Multiple carriers during a single journey. Each leg of the shipment is be handled by a separate transport carrier. The Shipper will have several contracts, one with each transport carrier to handle their specific leg of the shipment.",
          "Multimodal is defined as the movement of cargo from origin to destination by several modes of transport where each of these modes have a different transport carrier responsible, However under a single contract or bill of lading. Single carrier during a single journey. The same transport carrier is responsible for moving the shipment in all legs, in all modes. In simple terms, Multimodal is using various modes of transport but with one transport bill of lading.",
          "The differentiation between multimodal and intermodal lies in the contract/ bill of lading and transport carrier responsibility / liability of the movement.",
          "According to DHL, \"The advantage of both Intermodal and Multimodal Transport is given by the most efficient combination of multiple transport modes, optimizing lead times, reducing inventory costs and keeping the level of freight costs under control. This combination results in increased environmental sustainability, reducing the transportation carbon footprint\".",
          "Advantages of Multimodal transportation are associated with: a) Shipment tracking efficiency able to monitor with one transport carrier from door to door delivery; b) access to remote parts of the world with responsibility and liability of the movement with one transport carrier; c) efficiency in delivery time; and d) minimization of logistics coordination expenses of a shipper."
        ]
      }
    ]
  },
  
  "trade-fairs-events": {
    title: "Trade Fairs & Events",
    slug: "trade-fairs-events",
    bannerImage: "/Assets/Services/Subsections/trade fares/Banner.jpg",
    sections: [
      {
        paragraphs: [
          "A trade fair (trade show, trade exhibition, or expo) is an exhibition organized so that companies in a specific industry can showcase and demonstrate their latest products and services, meet with industry partners and customers, study activities of rivals, and examine recent market trends and opportunities. In contrast to consumer fairs, only some trade fairs are open to the public, while others can only be attended by company representatives (members of the trade, e.g. professionals) and members of the press, therefore trade shows are classified as either \"public\" or \"trade only\".",
          "A few fairs are hybrids of the two; one example is the Frankfurt Book Fair, which is trade only for its first three days and open to the general public on its final two days. They are held on a continuing basis in virtually all markets and normally attract companies from around the globe. For example, in the U.S., there are currently over 10,000 trade shows held every year, and several online directories have been established to help organizers, attendees, and marketers identify appropriate events."
        ]
      }
    ]
  },
  
  "transportation-management": {
    title: "Transportation Management",
    slug: "transportation-management",
    bannerImage: "/Assets/Services/Subsections/transportation management/Banner.jpg",
    sections: [
      {
        paragraphs: [
          "ICL is one of the famous Transport Company in Delhi/NCR. We are ISO certified and have a reputation of reliability in transportation of goods and parcels locally and nationally due to our professional approach, competitive pricing and large network.",
          "We take guarantee of goods during transportation. Our services are cost effective and the goods are delivered within the specified time frame. Our professional members as a team are dedicated to their work and give their best services. Our well established global networking and service support provide us a strong and secure base for meeting both standard and customized logistic needs."
        ]
      }
    ]
  },
  
  "lead-logistics-provider": {
    title: "Lead Logistics Provider (LLP)",
    slug: "lead-logistics-provider",
    bannerImage: "/Assets/Services/Subsections/lead logistics provider/Banner.jpg",
    contentImage: "/Assets/Services/Subsections/lead logistics provider/s-llp.png",
    sections: [
      {
        heading: "Managing your entire supply chain to meet changing business and customer needs",
        paragraphs: [
          "A lead logistics provider (LLP), also referred to as a 4th-party logistics provider (4PL), can direct every aspect of your supply chain including managing other 3PLs, overseeing transportation management, supervising warehouse operations or operating any other portion of your supply chain. An LLP becomes your partner in streamlining the processes and of moving parts and products, and creating a lean, cost-effective operation.",
          "An LLP (or 4PL) acts as your primary supply chain management provider. They will define processes and manage the acquisition and integration of logistics services, either through their own organization or via subcontractors. An LLP oversees every detail on your behalf."
        ]
      },
      {
        heading: "Our Expertise as a Lead Logistics Provider",
        paragraphs: [
          "As a lead logistics provider for businesses around the world, ICL finds new and improved ways to coordinate all aspects of supply chain service on a day-to-day basis.",
          "Every business has its strong points. Since ours happens to be warehousing and transportation management, or in other words, freight management, you can focus on perfecting and maintaining your core business."
        ]
      }
    ]
  },
  
  "aid-relief-services": {
    title: "Aid & Relief Services",
    slug: "aid-relief-services",
    bannerImage: "/Assets/Services/Subsections/aid and relief/Banner.jpg",
    sections: [
      {
        paragraphs: [
          "Bringing together the logistics prowess of ICL and the passion of our staff, Aid & Relief Services is dedicated to providing professional logistics services to the International Aid, Humanitarian and Development sector. Working with a number of high profile agencies, International Humanitarian Agencies, Non Governmental Organizations (NGO’s) and suppliers to the Humanitarian arena, ICL is recognized as a leading provider of professional logistics services to the sector."
        ]
      }
    ]
  },
  
  "customs-brokerage": {
    title: "Customs Brokerage",
    slug: "customs-brokerage",
    bannerImage: "/Assets/Services/Subsections/Custom Clearance/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Custom Clearance/s-Custom Clearance.jpg",
    sections: [
      {
        paragraphs: [
          "Customs brokerage firms facilitate the shipment and delivery of goods across geographical borders for individuals and organizations.",
          "The general public is often unaware of the sheer magnitude of goods and raw materials that cross these international borders every single day and what is involved in clearing these goods through customs in different countries."
        ]
      },
      {
        heading: "Customs Brokerage Expedites International Trade",
        paragraphs: [
          "Each country operates under a different set of rules and regulations regarding the transfer of goods entering or leaving their borders. Customs regulations and laws concerning import and export of goods are constantly changing all over the world, sometimes even on a daily basis.",
          "A customs brokerage firm is responsible for knowing all of these rules and regulations and ensuring that they are followed, in order to streamline the process of shipping goods as much as possible for the individual or organization. In effect, customs brokers alleviate the stress of dealing with customs officials and learning shipping regulations so that their clients can spend more time on what they are good at – managing their core business.",
          "Customs brokers serve in effect as translators, communicating with agencies and government throughout the shipping process, to ensure that all of the proper procedures have been followed."
        ]
      }
    ]
  },
  
  "cross-country-trade": {
    title: "Cross Country Trade",
    slug: "cross-country-trade",
    bannerImage: "/Assets/Services/Subsections/Cross country trade/Banner.jpg",
    contentImage: "/Assets/Services/Subsections/Cross country trade/s-cross country.jpg",
    sections: [
      {
        paragraphs: [
          "ICL has pioneered the Cross Trade concept in India and today has emerged as a full fledged Group dealing with cross trade enquiries and processing \"round the world\" cross trade shipments. To be able to offer its customers definite solutions, it has created a highly credible network of agents at various strategic locations across the globe.",
          "Today it‘s overseas co-ordination department is responsible for this function and it takes a lot of initiative to co-ordinate shipments, supervise connecting movements, collecting goods etc.",
          "ICL offers a geographically elaborate cross-trade. We provide cross-trading at competitive rates, flawless Documentation, infallible transportation and spot-on delivery for shipments. At all times, we do our best to work in the best interest of our customers.",
          "Our Cross Trade offerings cover a wide geographical region. We offer very innovative Cross Trading services to our customers:",
          "• Proper documentation.\n• Economical freight.\n• Ensuring to protect the interest of customers.",
          "Complete coordination between the origin, destination and Cross Trading points."
        ]
      }
    ]
  },

  "warehousing-and-distribution": {
    title: "Warehousing & Distribution",
    slug: "warehousing-and-distribution",
    bannerImage: "/Assets/Services/Subsections/Warehousing/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Warehousing/s-warehouse.jpg",
    sections: [
      {
        paragraphs: [
          "Strategic warehousing and distribution are critical components of a modern, resilient supply chain. At IC Logistics, we provide state-of-the-art facilities engineered to protect your inventory, streamline order fulfillment, and accelerate delivery timelines across regional and global markets.",
          "Our integrated approach ensures that from the moment your goods arrive at our docks to the final mile of delivery, every step is optimized for efficiency and full visibility."
        ]
      },
      {
        heading: "Advanced Inventory Management",
        paragraphs: [
          "Modern commerce moves at lightning speed, requiring dynamic storage solutions.",
          "• Real-Time Tracking: Utilizing advanced Warehouse Management Systems (WMS), we provide 24/7 visibility into your stock levels and movement.",
          "• Scalable Space: Whether you need short-term seasonal overflow or long-term dedicated space, our facilities scale to meet your exact footprint requirements.",
          "• Value-Added Services: We offer comprehensive pick-and-pack, kitting, labeling, and quality control inspections directly on-site to reduce handling times."
        ]
      }
    ]
  },

  "customs-clearance": {
    title: "Customs Clearance",
    slug: "customs-clearance",
    bannerImage: "/Assets/Services/Subsections/Custom Clearance/banner.jpg",
    contentImage: "/Assets/Services/Subsections/Custom Clearance/s-Custom Clearance.jpg",
    sections: [
      {
        paragraphs: [
          "Navigating the complexities of international trade regulations requires deep expertise and precision. Our dedicated customs clearance division acts as your strategic partner, ensuring that your cargo crosses borders smoothly, legally, and without unnecessary delays.",
          "We handle the bureaucracy so you can focus on your core business, mitigating the risks of fines, border holds, and compliance audits."
        ]
      },
      {
        heading: "Expertise You Can Trust",
        paragraphs: [
          "Global trade laws evolve rapidly, and a single error can halt a critical shipment.",
          "• Documentation & Compliance: We meticulously prepare all necessary import/export documentation, ensuring strict adherence to the latest tariff codes and trade agreements.",
          "• Duty & Tax Optimization: Our experts analyze your supply chain to identify opportunities for duty drawbacks, exemptions, and strategic tariff classifications.",
          "• 24/7 Processing: By leveraging direct electronic data interfaces (EDI) with national customs authorities, we pre-clear shipments while they are still in transit, ensuring rapid release upon arrival."
        ]
      }
    ]
  }
};
