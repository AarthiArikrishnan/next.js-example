// import { ClockIcon, SearchIcon, TrendingUpIcon } from "lucide-react";
// import { Button } from "../ui/button";
// import { Input } from "../ui/input";
// import ProductCard from "./product-card";
// import { products } from "@/db/schema";
// import { InferSelectModel } from "drizzle-orm"

// type Product = InferSelectModel<typeof products>;
// export default async function ProductExplorer({
//     products,
// }: {
//     products: Product[];
// }) {
    
//     return (
//      <div>
//         <div className="flex flex-col sm:flex-row gap-4 mb-8">
//             <div className="flex-1 relative">
//                 <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />

           
//         <Input 
//         type="text" 
//         placeholder="Search Products..."
//         className="pl-10"
//         onChange={(e) => {
//             console.log(e.target.value);
//         }}
//          />
//          </div>
           
//             <div className="flex gap-2">
//         <Button variant="outline">
//             <TrendingUpIcon className="size-4" />
//             Trending
//             </Button>
//         <Button>
//             <ClockIcon className="size-4" />
//             Recent
//             </Button>
//         </div>
//          </div>
//          <div className="mb-6">
//          <p className="text-sm text-muted-foreground">
//             Showing {products.length} Products
//             </p>
//          </div>

//         <div className="grid-wrapper">
//             {products.map((product) => (
//                 <ProductCard key={product.id} product={product} />
//             ))}

//         </div>
//      </div>
//     );
// }




// "use client";

// import { ClockIcon, SearchIcon, TrendingUpIcon } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import ProductCard from "@/components/products/product-card";
// import { ProductType } from "../../../types";
// import { useMemo, useState } from "react"



// export default function ProductExplorer({
//   products,
// }: {
//   products: ProductType[];
// }) {
//     const [sortBy, setSortBy] = useState<"trending" |
//     "recent" | "newset">(
//         "trending"
//     );
//     const [searchQuery, setSearchQuery] = useState("");
     
//     const filteredProducts = useMemo(() => {
//         const filtered = [...products];
        
//         if (searchQuery.length > 0) {
//             return filtered.filter((product) =>
//             product.name.toLowerCase().includes(searchQuery.toLowerCase())
//         );
//         }
//         switch(sortBy) {
//             case "trending":
//             return filtered.sort( (a,b) =>  b.voteCount - a
//             .voteCount);
            
//             case "recent":
//                 return filtered.sort(
//                     (a,b) =>
//                         new Date(b.createdAt || "").getTime() -
//                         new Date(a.createdAt || "").getTime()
//                 );

//                 case "newset":
//                 return filtered.sort(
//                     (a,b) =>
//                         new Date( b.createdAt || "").getTime() - 
//                         new Date(a.createdAt || "").getTime()
                
                   
//                 );
//                 default:
//                     return filtered;


//         }
        
//         return products;
// }, [searchQuery, products, sortBy]);
  
   
   
//   return (
//     <div>
//       <div className="flex flex-col sm:flex-row gap-4 mb-8">
//         <div className="relative flex-1">
//           <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />

//           <Input
//             type="text"
//             placeholder="Search Products..."
//             className="pl-10"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//           />
//         </div>

//         <div className="flex gap-2">
//           <Button
//            variant={sortBy === "trending" ? "default" :
//             "outline"}
//            onClick={() => setSortBy ("trending")} 
//             >
//             <TrendingUpIcon className="size-4" />
//             Trending
//           </Button>
//           <Button
//           variant={sortBy === "recent" ? "default" :
//             "outline"}
//             onClick={() => setSortBy("recent")}
//             >
           
//             <ClockIcon className="size-4" />
//             Recent
//           </Button>
//         </div>
//       </div>

//       <div className="mb-6">
//         <p className="text-sm text-muted-foreground">
//           Showing {filteredProducts.length} products
//         </p>
//       </div>

//       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//         {filteredProducts.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// }






















"use client";

import { ProductType } from "@/types";

export default function ProductExplorer({
  products,
}: {
  products: ProductType[];
}) {
  if (!products.length) {
    return <p>Showing 0 products</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.slice(0, 9).map((product) => (
        <div
          key={product.id}
          className="border rounded-lg p-4 bg-background"
        >
          {/* ✅ PRODUCT NAME */}
          <h3 className="text-lg font-semibold">
            {product.name}
          </h3>

          {/* Tagline */}
          {product.tagline && (
            <p className="text-sm text-muted-foreground mt-1">
              {product.tagline}
            </p>
          )}

          {/* Website link */}
          {product.websiteUrl && (
            <a
              href={product.websiteUrl}
              target="_blank"
              className="text-sm text-blue-600 mt-2 inline-block"
            >
              Visit Website →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
