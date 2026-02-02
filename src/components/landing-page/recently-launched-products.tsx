




// import { RocketIcon } from "lucide-react";
// import SectionHeader from "../common/section-header";
// import ProductCard from "../products/product-card";
// import EmptyState from "../common/empty-state";

// export default function RecentlyLaunchedProducts() {
//   const recentlyLaunchedProducts = [];

//   return (
//     <section className="py-20">
//       <div className="wrapper ">
//         <SectionHeader
//           title="Recently Launched"
//           icon={RocketIcon}
//           description="Discover the latest products from our community"
//         />

//         {recentlyLaunchedProducts.length > 0 ? (
//           <div className="grid-wrapper">
//             {recentlyLaunchedProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         ) : (
//             <EmptyState  message="No products launched in the last week. Check back soon for new launches." icon={CalenderIcon}/>
          
//         )}
//       </div>
//     </section>
//   );
// }




// import { RocketIcon, CalendarIcon } from "lucide-react";
// import SectionHeader from "../common/section-header";
// import ProductCard from "../products/product-card";
// import EmptyState from "../common/empty-state";
// import { getRecentlyLaunchedProducts } from "@/lib/products/product-select";

// export default function RecentlyLaunchedProducts() {
//   const recentlyLaunchedProducts = [];

//   return (
//     <section className="py-20">
//       <div className="wrapper space-y-12">
//         <SectionHeader
//           title="Recently Launched"
//           icon={RocketIcon}
//           description="Discover the latest products from our community"
//         />

//         {recentlyLaunchedProducts.length > 0 ? (
//           <div className="grid-wrapper">
//             {recentlyLaunchedProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         ) : (
//           <EmptyState
//             message="No products launched in the last week. Check back soon for new launches."
//             icon={CalendarIcon}
//           />
//         )}
//       </div>
//     </section>
//   );
// }

// interface Product {
//   id: number;
//   name: string;
//   description: string;
//   tags: string[];
//   votes: number;
//   isFeatured: boolean;
// }


// export default async function 
// RecentlyLaunchedProducts() {
//   const recentlyLaunchedProducts = await
//   getRecentlyLaunchedProducts();
//   console.log("RECENT PRODUCTS:", recentlyLaunchedProducts);

//   return (
//     <section className="py-20">
//       <div className="wrapper space-y-12">
//         <SectionHeader
//           title="Recently Launched"
//           icon={RocketIcon}
//           description="Discover the latest products from our community"
//         />

//         {recentlyLaunchedProducts.length > 0 ? (
//           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
//             {recentlyLaunchedProducts.map((product) => (
//               <ProductCard key={product.id} product={product} />
//             ))}
//           </div>
//         ) : (
//           <EmptyState
//             message="No products launched in the last week. Check back soon for new launches."
//             icon={CalendarIcon}
//           />
//         )}
//       </div>
//     </section>
//   );
// }











import { CalendarIcon } from "lucide-react";
import SectionHeader from "@/components/common/section-header";
import ProductCard from "@/components/products/product-card";

const recentlyLaunchedProducts = [
  {
    id: 1,
    name: "ParityKit",
    description: "Automated pricing optimization",
    tags: ["SaaS", "Pricing"],
    voteCount: 110,
  },
  {
    id: 2,
    name: "ProofyBubble",
    description: "Real-time social proof notifications",
    tags: ["Marketing", "SaaS"],
    voteCount: 85,
  },
  {
    id: 3,
    name: "APIHub",
    description: "Centralized API management",
    tags: ["Developer Tools", "API"],
    voteCount: 130,
  },
  {
    id: 4,
    name: "EmailCraft",
    description: "Design and send emails easily",
    tags: ["Email", "Marketing"],
    voteCount: 70,
  },
  {
    id: 5,
    name: "Modern Full Stack Next.js Course",
    description: "Learn to build modern full stack apps with Next.js",
    tags: ["Next.js", "Tailwind CSS", "Full Stack"],
    voteCount: 120,
  },
  {
    id: 6,
    name: "AI Course",
    description: "Learn AI & ML from scratch",
    tags: ["AI", "Education"],
    voteCount: 95,
  },
];

export default function RecentlyLaunched() {
  const hasProducts = recentlyLaunchedProducts.length > 0;

  return (
    <section className="py-20">
      <div className="wrapper">
        <SectionHeader
          title="Recently Launched"
          icon={CalendarIcon}
          description="Discover the latest products from our community"
        />

        {hasProducts ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 auto-rows-fr">
            {recentlyLaunchedProducts.map((product) => (
              <ProductCard key={product.id} product={product as any} />
            ))}
          </div>
        ) : (
          // Empty state (your current UI)
          <div className="mt-12 flex flex-col items-center justify-center rounded-xl border bg-muted/20 p-12 text-center">
            <CalendarIcon className="mb-4 h-10 w-10 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              No products launched in the last week. Check back soon for new
              launches.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}


