// import { StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";

// export default function FeaturedProducts() {
//     return (
//         <section className="py-20 bg-muted/20">
//             <div  className="wrapper">
//                 <div className="flex items-center
//                 justify-between mb-8">
           
//             <SectionHeader
//              title="Featured Today"
//               icon= {StarIcon} 
//               description="Top picks from our community
//               this week."
//                />
//             </div>
//             </div>
//         </section>
//     );
// }








// import { ArrowUpRightIcon, StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";
// import Link from "next/link";
// import { Button } from "../ui/button";
// import ProductCard from "../products/product-card";
// import { getFeaturedProducts } from "@/lib/products/product-select";

// // const featuredProduct =[
// //     {
// //         id: 1,
// //         name: "parityKit",
// //         description: "A toolkit for creating parity products",
// //         tags:["SaaS", "pricing", "Global" ],
// //         votes:615,
// //         isFeatured: true,

// //     },
// //     {
// //         id: 2,
// //         name: "Modern Full Stack Next.js Course",
// //         description: "Learn to build production-ready full stack apps with Next,js",
// //         tags:["Next,js", "Full-Stack", "course" ],
// //         votes:124,
// //         isFeatured: false,

// //     },
// // ];





// export default async function FeaturedProducts() {
//     const featuredProduct = await getFeaturedProducts();
//   return (
//     <section className="py-20 bg-muted/20">
//       <div className="wrapper">
//         <div className="flex items-center
//         justify-between mb-8">
//         <SectionHeader
//           title="Featured Today"
//           icon={StarIcon}
//           description="Top picks from our community this week."
//         />
//         <Button variant="outline" asChild
//         className="hidden sm:flex">
//            <Link href="/explore">
//             View All<ArrowUpRightIcon
//            className="size-4" />
//            </Link>
//             </Button>
//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {featuredProduct.map((product) => 
//         <ProductCard key={product.id} product=
//     {product} />)}
//       </div>
//       </div>
//     </section>
//   );
// }






// src/components/landing-page/featured-products.tsx
// import { ArrowUpRightIcon, StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";
// import Link from "next/link";
// import { Button } from "../ui/button";
// import { getFeaturedProducts } from "@/lib/products/product-select";

// export default async function FeaturedProducts() {
//   const featuredProduct = await getFeaturedProducts();

//   return (
//     <section className="py-20 bg-muted/20">
//       <div className="wrapper">
//         <div className="flex items-center justify-between mb-8">
//           <SectionHeader
//             title="Featured Today"
//             icon={StarIcon}
//             description="Top picks from our community this week."
//           />

//           <Button variant="outline" asChild className="hidden sm:flex">
//             <Link href="/explore">
//               View All <ArrowUpRightIcon className="size-4 ml-1" />
//             </Link>
//           </Button>
//         </div>

//         {/* ✅ EMPTY STATE */}
//         {featuredProduct.length === 0 ? (
//           <p className="text-muted-foreground">
//             No featured products yet.
//           </p>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {featuredProduct.map((product) => (
//               <div
//                 key={product.id}
//                 className="border rounded-lg p-4 bg-background"
//               >
//                 <h3 className="text-lg font-semibold">
//                   {product.name}
//                 </h3>
//                 <p className="text-sm text-muted-foreground">
//                   {product.tagline}
//                 </p>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }



// "use cache";
// import { ArrowUpRightIcon, StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";
// import Link from "next/link";
// import { Button } from "../ui/button";
// import { getFeaturedProducts } from "@/lib/products/product-select";
// import ProductCard from "../products/product-card";

// export default async function FeaturedProducts() {
//   const featuredProduct = await getFeaturedProducts();

//   return (
//     <section className="py-20 bg-muted/20">
//       <div className="wrapper">
//         <div className="mb-8 flex items-center justify-between">
//           <SectionHeader
//             title="Featured Today"
//             icon={StarIcon}
//             description="Top picks from our community this week."
//           />

//           <Button variant="outline" asChild className="hidden sm:flex">
//             <Link href="/explore">
//               View All <ArrowUpRightIcon className="ml-1 size-4" />
//             </Link>
//           </Button>
//         </div>

//         <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//           {featuredProduct.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }















// import { ArrowUpRightIcon, StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";
// import Link from "next/link";
// import { Button } from "../ui/button";
// import { getFeaturedProducts } from "@/lib/products/product-select";
// import ProductCard from "../products/product-card";
// import EmptyState from "@/components/common/empty-state";

// export default async function FeaturedProducts() {
//   const featuredProducts = await getFeaturedProducts();

//   // ✅ Handle empty DB result properly
//   if (!featuredProducts || featuredProducts.length === 0) {
//     return (
//       <section className="py-20 bg-muted/20">
//         <div className="wrapper space-y-8">
//           <SectionHeader
//             title="Featured Today"
//             icon={StarIcon}
//             description="Top picks from our community this week."
//           />

//           <EmptyState
//             title="No featured products yet"
//             description="Be the first to submit a product!"
//           />
//         </div>
//       </section>
//     );
//   }

//   return (
//     <section className="py-20 bg-muted/20">
//       <div className="wrapper">
//         <div className="mb-8 flex items-center justify-between">
//           <SectionHeader
//             title="Featured Today"
//             icon={StarIcon}
//             description="Top picks from our community this week."
//           />

//           <Button variant="outline" asChild className="hidden sm:flex">
//             <Link href="/explore">
//               View All <ArrowUpRightIcon className="ml-1 size-4" />
//             </Link>
//           </Button>
//         </div>

//         {/* ✅ Render cards */}
//         <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
//           {featuredProducts.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }












// "use cache";
// import { ArrowUpRightIcon, StarIcon } from "lucide-react";
// import SectionHeader from "@/components/common/section-header";
// import Link from "next/link";
// import { Button } from "../ui/button";
// import ProductCard from "../products/product-card";

// const demoProducts = [
//   {
//     id: 1,
//     name: "Modern Full Stack Next.js Course",
//     description: "Learn to build modern full stack apps with Next.js",
//     tags: ["Next.js", "Tailwind CSS", "Full Stack"],
//     voteCount: 120,
//   },
//   {
//     id: 2,
//     name: "TaskFlow Pro",
//     description: "Streamline team workflows with automation",
//     tags: ["Productivity", "SaaS"],
//     voteCount: 98,
//   },
//   {
//     id: 3,
//     name: "CodeSnap",
//     description: "Create beautiful code screenshots",
//     tags: ["Developer Tools", "Design"],
//     voteCount: 150,
//   },
//   {
//     id: 4,
//     name: "ProofyBubble",
//     description: "Real-time social proof notifications",
//     tags: ["Marketing", "SaaS"],
//     voteCount: 85,
//   },
//   {
//     id: 5,
//     name: "ParityKit",
//     description: "Automated pricing optimization",
//     tags: ["SaaS", "Pricing"],
//     voteCount: 110,
//   },
//   {
//     id: 6,
//     name: "DataViz Pro",
//     description: "Charts and dashboards for analytics",
//     tags: ["Analytics", "Design"],
//     voteCount: 95,
//   },
//   {
//     id: 7,
//     name: "EmailCraft",
//     description: "Design and send emails easily",
//     tags: ["Email", "Marketing"],
//     voteCount: 70,
//   },
//   {
//     id: 8,
//     name: "APIHub",
//     description: "Centralized API management",
//     tags: ["Developer Tools", "API"],
//     voteCount: 130,
//   },
// ];

// export default function FeaturedProducts() {
//   return (
//     <section className="py-20 bg-muted/20">
//       <div className="wrapper">
//         <div className="mb-8 flex items-center justify-between">
//           <SectionHeader
//             title="Featured Today"
//             icon={StarIcon}
//             description="Top picks from our community this week."
//           />

//           <Button variant="outline" asChild className="hidden sm:flex">
//             <Link href="/explore">
//               View All <ArrowUpRightIcon className="ml-1 size-4" />
//             </Link>
//           </Button>
//         </div>

//         {/* ✅ 2 per row + equal heights */}
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 auto-rows-fr">
//           {demoProducts.map((product) => (
//             <ProductCard key={product.id} product={product as any} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


















"use cache";

import { ArrowUpRightIcon, StarIcon } from "lucide-react";
import SectionHeader from "@/components/common/section-header";
import Link from "next/link";
import { Button } from "../ui/button";
import ProductCard from "../products/product-card";

const demoProducts = [
  {
    id: 1,
    name: "Modern Full Stack Next.js Course",
    description: "Learn to build modern full stack apps with Next.js",
    tags: ["Next.js", "Tailwind CSS", "Full Stack"],
    voteCount: 120,
  },
  {
    id: 2,
    name: "TaskFlow Pro",
    description: "Streamline team workflows with automation",
    tags: ["Productivity", "SaaS"],
    voteCount: 98,
  },
  {
    id: 3,
    name: "CodeSnap",
    description: "Create beautiful code screenshots",
    tags: ["Developer Tools", "Design"],
    voteCount: 150,
  },
  {
    id: 4,
    name: "ProofyBubble",
    description: "Real-time social proof notifications",
    tags: ["Marketing", "SaaS"],
    voteCount: 85,
  },
  {
    id: 5,
    name: "ParityKit",
    description: "Automated pricing optimization",
    tags: ["SaaS", "Pricing"],
    voteCount: 110,
  },
  {
    id: 6,
    name: "DataViz Pro",
    description: "Charts and dashboards for analytics",
    tags: ["Analytics", "Design"],
    voteCount: 95,
  },
  {
    id: 7,
    name: "EmailCraft",
    description: "Design and send emails easily",
    tags: ["Email", "Marketing"],
    voteCount: 70,
  },
  {
    id: 8,
    name: "APIHub",
    description: "Centralized API management",
    tags: ["Developer Tools", "API"],
    voteCount: 130,
  },
];

export default async function FeaturedProducts() {
  return (
    <section className="py-20 bg-muted/20">
      <div className="wrapper">
        <div className="mb-8 flex items-center justify-between">
          <SectionHeader
            title="Featured Today"
            icon={StarIcon}
            description="Top picks from our community this week."
          />

          <Button variant="outline" asChild className="hidden sm:flex">
            <Link href="/explore">
              View All <ArrowUpRightIcon className="ml-1 size-4" />
            </Link>
          </Button>
        </div>

        {/* ✅ 2 per row + equal heights */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 auto-rows-fr">
          {demoProducts.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </div>
    </section>
  );
}
