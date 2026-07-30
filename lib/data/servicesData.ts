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
          "When speed is critical, our air freight solutions ensure your cargo reaches global destinations with precision, security, and complete shipment visibility.",
          "Our express air solutions provide the predictability needed for time-sensitive global supply chains. We minimize transit times and ensure strict security protocols, enabling you to participate in international trade with confidence and agility."
        ]
      },
      {
        heading: "Dedicated Capacity for Critical Shipments",
        paragraphs: [
          "We offer flexible consolidation models tailored to your business needs:",
          "• Dedicated Capacity (FCL): Secure exclusive space for high-volume or sensitive shipments, ensuring maximum security, faster transit, and uninterrupted handling.",
          "• Flexible Consolidation (LCL): Optimize logistics costs for smaller shipments without compromising the speed and reliability of air transit."
        ]
      },
      {
        heading: "Global Reach & Reliability",
        paragraphs: [
          "Integrated seamlessly with our marine, rail, and ground networks, our air logistics deliver end-to-end efficiency. We provide the infrastructure and expertise required to navigate complex global markets.",
          "Let's streamline your logistics and build a resilient supply chain tailored to your business needs."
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
          "For high-volume global trade, our ocean freight solutions offer scalable, secure, and cost-optimized transit for your most vital cargo. We manage the complexities of international shipping so you can focus on driving your business forward.",
          "We provide reliable maritime transport tailored to the scale of your enterprise. Whether you require dedicated container capacity or cost-efficient consolidation, our global network ensures your supply chain remains uninterrupted."
        ]
      },
      {
        heading: "Optimized Logistics and Predictable Timelines",
        paragraphs: [
          "Navigating international trade compliance can be complex. Our experts manage all standardized shipping obligations, mitigating risks and ensuring seamless port-to-port and door-to-door delivery.",
          "We align our maritime schedules with your operational requirements, delivering transparency and predictability across every nautical mile.",
          "Speak with our logistics specialists today to get a customized shipping strategy."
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
          "Our integrated overland haulage network forms the critical artery for your end-to-end ground operations. We engineer secure, highly efficient, and scalable land transport solutions designed to accelerate your supply chain and drive operational excellence.",
          "• Extensive reach across key economic corridors",
          "• Seamless integration with port and warehouse infrastructure",
          "• Reduced operational risks through centralized transport management",
          "By combining our owned fleet capabilities with advanced routing, we ensure your goods move efficiently from origin to destination."
        ]
      },
      {
        heading: "Strategic Rail Connectivity",
        paragraphs: [
          "Leveraging established rail corridors, we optimize the overland flow of high-volume goods. Our dedicated rake handling and strategic terminal access reduce transit costs and improve supply chain sustainability.",
          "Our rail and road services are fully integrated with our broader sea, air, and warehousing solutions, providing a single point of control for your entire logistics operation.",
          "Build a resilient supply chain with us and optimize your overland transport strategy."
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
          "Streamline your global sourcing with our advanced buyer's consolidation services. We centralize goods from multiple suppliers into highly efficient single shipments, reducing transit complexity and optimizing your logistics spend."
        ]
      },
      {
        heading: "Lean Operations Through Strategic Consolidation",
        paragraphs: [
          "We maximize container utilization to ensure your cargo moves intelligently. Dedicated shipments are sealed and tracked until final delivery, bypassing unnecessary distribution centers and accelerating time-to-market.",
          "Experience fewer handling points, reduced operational risks, and complete transparency across your supply chain.",
          "Let's streamline your logistics with a tailored consolidation strategy."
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
          "Achieving optimal supply chain efficiency requires more than just moving cargo from point A to point B. Our intermodal and multimodal solutions intelligently combine transport methods to balance speed, cost, and reliability across your entire logistics network.",
          "We engineer customized routing strategies that minimize handling and accelerate delivery. Whether navigating complex regional infrastructures or managing global shipments, our unified approach removes logistical friction.",
          "By managing the entire journey under a single point of contact, we eliminate the administrative burden of coordinating multiple carriers, ensuring clear liability and unbroken shipment visibility.",
          "Optimize your lead times, control freight costs, and reduce your carbon footprint with our integrated transport solutions.",
          "Speak with our logistics specialists to design a multimodal strategy that scales with your enterprise."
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
          "Executing a successful global event requires flawless logistics. We provide specialized transport and handling solutions for trade fairs and exhibitions, ensuring your high-value assets arrive on time and in pristine condition.",
          "From temporary export documentation to on-site handling and return shipping, our dedicated events team manages the critical path. We eliminate logistical uncertainties so your team can focus entirely on showcasing your brand.",
          "Get a customized shipping strategy for your next international exhibition and experience uncompromising reliability."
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
          "A robust transportation strategy is the foundation of a competitive enterprise. Our transportation management solutions deliver the capacity, visibility, and control necessary to optimize your distribution network.",
          "We combine industry best practices with an extensive carrier network to ensure your shipments are delivered securely and precisely on schedule. Our experienced professionals engineer tailored transport solutions that adapt to your evolving business needs.",
          "Let's streamline your logistics and drive operational excellence across your transport network."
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
        heading: "Enterprise-Grade Supply Chain Orchestration",
        paragraphs: [
          "Transform your supply chain into a strategic advantage. As your Lead Logistics Provider (LLP), we architect, optimize, and manage your entire logistics ecosystem, delivering end-to-end efficiency and complete operational visibility.",
          "We act as your central control tower, seamlessly integrating transportation, warehousing, and third-party services. By aligning logistics performance directly with your business goals, we drive continuous improvement and cost optimization."
        ]
      },
      {
        heading: "Strategic Operational Leadership",
        paragraphs: [
          "Leveraging our global network and deep industry expertise, we proactively manage risks and adapt to market shifts, ensuring your supply chain remains agile and resilient.",
          "Focus on your core business while our dedicated professionals orchestrate a lean, high-performing logistics network.",
          "Let's build a resilient supply chain together."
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
          "When humanitarian crises demand immediate action, rapid and reliable logistics are critical. We provide specialized, mission-critical transport solutions for NGOs, international agencies, and relief organizations operating in challenging environments.",
          "Our dedicated aid logistics team navigates complex geopolitical landscapes to ensure life-saving supplies reach their destinations safely and without delay. Trust our operational excellence to support your humanitarian missions.",
          "Speak with our logistics specialists to establish a robust framework for your relief operations."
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
          "Seamless border crossings are vital to maintaining supply chain momentum. Our customs brokerage experts proactively manage global trade compliance, ensuring your international shipments clear regulatory hurdles with absolute precision.",
          "We transform complex regulatory landscapes into a competitive advantage, eliminating border delays and minimizing operational friction for your enterprise."
        ]
      },
      {
        heading: "Ensuring Global Compliance and Speed",
        paragraphs: [
          "International trade regulations are dynamic and stringent. Our dedicated professionals act as your strategic advisors, ensuring strict adherence to evolving tariffs, laws, and security protocols.",
          "We manage all agency communications and documentation on your behalf, mitigating the risk of audits or holds. Protect your supply chain and accelerate your global trade.",
          "Let's streamline your logistics with our expert customs brokerage solutions."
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
          "Managing shipments between foreign markets requires exceptional coordination and trust. Our cross-country trade solutions provide seamless, round-the-world logistics, orchestrating complex movements without the cargo ever entering your home country.",
          "We deliver flawless documentation, strict confidentiality, and precise transportation, ensuring your global transactions are executed effortlessly."
        ]
      },
      {
        heading: "Strategic Global Orchestration",
        paragraphs: [
          "Our strategic global network guarantees absolute control over origin and destination points, protecting your business interests while optimizing freight economies.",
          "• Complete supply chain confidentiality",
          "• Optimized global routing and cost management",
          "• Flawless international documentation",
          "Get a customized shipping strategy for your complex global trading requirements."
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
          "Strategic warehousing and distribution are critical to a resilient supply chain. We provide state-of-the-art facilities engineered to secure your inventory, streamline order fulfillment, and accelerate global market delivery.",
          "From inbound receipt to the final mile, every operational step is optimized for maximum efficiency and total inventory visibility."
        ]
      },
      {
        heading: "Dynamic Inventory Control",
        paragraphs: [
          "Modern commerce demands adaptable storage and fulfillment solutions.",
          "• Complete Visibility: Advanced systems provide real-time insights into your inventory lifecycle.",
          "• Scalable Operations: Flexible footprint solutions that adapt instantly to your changing business needs.",
          "• Integrated Fulfillment: Precision pick-and-pack, kitting, and quality control that reduce handling and accelerate time-to-market.",
          "Speak with our logistics specialists to optimize your distribution network."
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
          "Navigating international trade regulations requires deep expertise and unyielding precision. Our customs clearance division serves as your strategic partner, ensuring cargo crosses borders legally, swiftly, and without costly interruptions.",
          "We manage the entire regulatory burden, actively mitigating the risks of border holds and compliance penalties so you can focus on growth."
        ]
      },
      {
        heading: "Proactive Compliance Management",
        paragraphs: [
          "A single regulatory misstep can halt your supply chain. We ensure complete compliance across all borders.",
          "• Precise Documentation: Meticulous preparation adhering to the latest international trade agreements.",
          "• Strategic Duty Optimization: Proactive identification of tariff classifications and exemptions to reduce your landed costs.",
          "• Accelerated Processing: Leveraging direct digital interfaces with customs authorities to pre-clear shipments in transit.",
          "Build a resilient supply chain with our expert customs clearance services."
        ]
      }
    ]
  }
};
