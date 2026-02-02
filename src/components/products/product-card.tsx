





// import Link from "next/link";
// import {
//   Card,
//   CardHeader,
//   CardTitle,
//   CardDescription,
//   CardFooter,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import {
//   ChevronDownIcon,
//   ChevronUpIcon,
//   StarIcon,
// } from "lucide-react";
// import { cn } from "@/lib/utils";

// import {InferSelectModel } from "@/db/schema";


// // interface Product {
// //   id: number;
// //   name: string;
// //   description: string;
// //   tags: string[];
// //   votes: number;
// //   isFeatured: boolean;
// // }
// type Product = InferSelectModel<typeof products>;

// export default function ProductCard({
//   product,
// }: {
//   product: Product;
// }) {
//   const hasVoted = false;

//   return (
//     <Link href={`/products/${product.id}`}>
//       <Card className="group hover:bg-primary-foreground/10 border border-border transition">
//         <CardHeader className="space-y-3">
//           {/* TOP ROW */}
//           <div className="flex items-start justify-between gap-4">
//             {/* LEFT SIDE */}
//             <div className="space-y-1">
//               <div className="flex items-center gap-2">
//                 <CardTitle className="text-lg group-hover:text-primary transition-colors">
//                   {product.name}
//                 </CardTitle>

//                 {product.isFeatured && (
//                   <Badge className="gap-1 bg-primary text-primary-foreground">
//                     <StarIcon className="size-3 fill-current" />
//                     Featured
//                   </Badge>
//                 )}
//               </div>

//               <CardDescription>
//                 {product.description}
//               </CardDescription>
//             </div>

//             {/* RIGHT SIDE – VOTING */}
//             <div className="flex flex-col items-center gap-1 shrink-0">
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className={cn(
//                   "h-8 w-8",
//                   hasVoted
//                     ? "bg-primary/10 text-primary"
//                     : "text-muted-foreground hover:text-primary"
//                 )}
//               >
//                 <ChevronUpIcon className="size-5" />
//               </Button>

//               <span className="text-sm font-semibold">
//                 {product.votes}
//               </span>

//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className={cn(
//                   "h-8 w-8",
//                   hasVoted
//                     ? "text-destructive hover:text-destructive"
//                     : "opacity-50 cursor-not-allowed"
//                 )}
//                 disabled={!hasVoted}
//               >
//                 <ChevronDownIcon className="size-5" />
//               </Button>
//             </div>
//           </div>
//         </CardHeader>

//         {/* TAGS */}
//         <CardFooter>
//           <div className="flex flex-wrap gap-2">
//             {product.tags.map((tag) => (
//               <Badge key={tag} variant="secondary">
//                 {tag}
//               </Badge>
//             ))}
//           </div>
//         </CardFooter>
//       </Card>
//     </Link>
//   );
// }



// import {
//   ArrowUpIcon,
//   ArrowDownIcon,
// } from "lucide-react";

// type Product = {
//   id: number;
//   name: string;
//   tagline: string | null;
//   tags?: string[] | null;
//   voteCount?: number | null;
// };

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <div
//       className="
//         group relative rounded-xl border bg-background p-5
//         transition-all duration-200
//         hover:shadow-lg hover:border-primary/40
//       "
//     >
//       {/* VOTE BADGE */}
//       <div className="absolute right-4 top-4 flex flex-col items-center rounded-md border px-2 py-1 text-sm font-medium">
//         <ArrowUpIcon className="h-4 w-4 text-muted-foreground" />

//         <span className="text-sm font-semibold">
//           {product.voteCount ?? 0}
//         </span>

//         <ArrowDownIcon className="h-4 w-4 text-muted-foreground" />
//       </div>

//       {/* TITLE */}
//       <h3 className="text-lg font-semibold group-hover:text-primary">
//         {product.name}
//       </h3>

//       {/* TAGLINE */}
//       <p className="mt-1 text-sm text-muted-foreground">
//         {product.tagline}
//       </p>

//       {/* TAGS */}
//       {product.tags && product.tags.length > 0 && (
//         <div className="mt-4 flex flex-wrap gap-2">
//           {product.tags.map((tag) => (
//             <span
//               key={tag}
//               className="
//                 rounded-full bg-primary/10 px-3 py-1
//                 text-xs font-medium text-primary
//               "
//             >
//               {tag}
//             </span>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }














// import {
//   ArrowUpIcon,
//   ArrowDownIcon,
// } from "lucide-react";

// type Product = {
//   id: number;
//   name: string;
//   tagline: string | null;
//   tags?: string[] | null;
//   voteCount?: number | null;
// };

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <div
//       className="
//         group relative rounded-xl border bg-background p-5
//         transition-all duration-200
//         hover:shadow-lg hover:border-primary/40
//       "
//     >
//       {/* VOTE CONTROLS */}
//       <div className="absolute right-4 top-4 flex flex-col items-center rounded-md border bg-background px-2 py-1">
//         <button
//           type="button"
//           className="
//             rounded p-1
//             text-muted-foreground
//             hover:bg-primary/10 hover:text-primary
//             active:scale-95
//           "
//           aria-label="Upvote"
//         >
//           <ArrowUpIcon className="h-4 w-4" />
//         </button>

//         <span className="text-sm font-semibold">
//           {product.voteCount ?? 0}
//         </span>

//         <button
//           type="button"
//           className="
//             rounded p-1
//             text-muted-foreground
//             hover:bg-destructive/10 hover:text-destructive
//             active:scale-95
//           "
//           aria-label="Downvote"
//         >
//           <ArrowDownIcon className="h-4 w-4" />
//         </button>
//       </div>

//       {/* TITLE */}
//       <h3 className="text-lg font-semibold group-hover:text-primary">
//         {product.name}
//       </h3>

//       {/* TAGLINE */}
//       <p className="mt-1 text-sm text-muted-foreground">
//         {product.tagline}
//       </p>

//       {/* TAGS */}
      
//               {product.tags && product.tags.length > 0 && (
//   <div className="mt-4 flex flex-wrap gap-2">
//     {product.tags.map((tag) => (
//       <span
//         key={tag}
//         className="
//           rounded-full
//           bg-sky-100
//           px-3 py-1
//           text-xs font-medium
//           text-sky-700
//           dark:bg-sky-900/30
//           dark:text-sky-300
//         "
//       >
//         {tag}
//             </span>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }







// import {
//   ArrowUpIcon,
//   ArrowDownIcon,
// } from "lucide-react";

// type Product = {
//   id: number;
//   name: string;
//   tagline?: string | null;
//   description?: string | null;
//   tags?: string[] | null;
//   voteCount?: number | null;
// };

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <div
//       className="
//         h-full
//         rounded-xl border bg-background
//         p-5
//         transition
//         hover:border-primary/40 hover:shadow-md
//         flex justify-between gap-4
//       "
//     >
//       {/* LEFT CONTENT */}
//       <div className="flex flex-col justify-between">
//         <div>
//           {/* TITLE */}
//           <h3 className="text-base font-semibold">
//             {product.name}
//           </h3>

//           {/* DESCRIPTION */}
//           <p className="mt-1 text-sm text-muted-foreground line-clamp-2 min-h-[40px]">
//             {product.tagline}
//           </p>
//         </div>

//         {/* TAGS */}
//         {product.tags && product.tags.length > 0 && (
//           <div className="mt-4 flex flex-wrap gap-2">
//             {product.tags.map((tag) => (
//               <span
//                 key={tag}
//                 className="
//                   rounded-full bg-sky-100
//                   px-3 py-1
//                   text-xs font-medium
//                   text-sky-700
//                   dark:bg-sky-900/30
//                   dark:text-sky-300
//                 "
//               >
//                 {tag}
//               </span>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* RIGHT VOTE COLUMN */}
//       <div className="flex flex-col items-center justify-center rounded-lg border px-2">
//         <ArrowUpIcon className="h-4 w-4 text-muted-foreground" />

//         <span className="my-1 text-sm font-semibold">
//           {product.voteCount ?? 0}
//         </span>

//         <ArrowDownIcon className="h-4 w-4 text-muted-foreground" />
//       </div>
//     </div>
//   );
// }


















// import {
//   ArrowUpIcon,
//   ArrowDownIcon,
// } from "lucide-react";


// import VotingButtons from "./voting-buttons";

// type Product = {
//   id: number;
//   name: string;
//   tagline?: string | null;
//   description?: string | null;
//   tags?: string[] | null;
//   voteCount?: number | null;
// };

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <div
//       className="
//         h-full
//         rounded-xl border bg-background
//         p-5
//         transition
//         hover:border-primary/40 hover:shadow-md
//         flex justify-between gap-4
//       "
//     >
//       {/* LEFT CONTENT */}
//       <div className="flex flex-col justify-between">
//         <div>
//           {/* TITLE */}
//           <h3 className="text-base font-semibold">
//             {product.name}
//           </h3>

//           {/* ✅ DESCRIPTION (FIXED & CORRECT PLACE) */}
//           {(product.description || product.tagline) && (
//             <p className="mt-1 min-h-[40px] line-clamp-2 text-sm text-muted-foreground">
//               {product.description ?? product.tagline}
//             </p>
//           )}
//         </div>
//         {/**Voting Buttons */}
//         <VotingButtons  hasVoted={hasVoted}
//          voteCount={product.voteCount}/>

//         {/* TAGS */}
//         {product.tags && product.tags.length > 0 && (
//           <div className="mt-4 flex flex-wrap gap-2">
//             {product.tags.map((tag) => (
//               <span
//                 key={tag}
//                 className="
//                   rounded-full bg-sky-100
//                   px-3 py-1
//                   text-xs font-medium
//                   text-sky-700
//                   dark:bg-sky-900/30
//                   dark:text-sky-300
//                 "
//               >
//                 {tag}
//               </span>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* RIGHT VOTE COLUMN */}
//       <div className="flex flex-col items-center justify-center rounded-lg border px-2">
//         <ArrowUpIcon className="h-4 w-4 text-muted-foreground" />

//         <span className="my-1 text-sm font-semibold">
//           {product.voteCount ?? 0}
//         </span>

//         <ArrowDownIcon className="h-4 w-4 text-muted-foreground" />
//       </div>
//     </div>
//   );
// }











import Link from "next/link";
import VotingButtons from "./voting-buttons";

type Product = {
  id: number;
  name: string;
  tagline?: string | null;
  description?: string | null;
  tags?: string[] | null;
  voteCount?: number | null;
};

interface ProductCardProps {
  product: Product;
  hasVoted?: boolean;
}

export default function ProductCard({
  product,
  hasVoted = false, // TEMP until real auth logic
}: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`}>
      <div
        className="group h-full rounded-xl border bg-background p-5 transition hover:border-primary/40 hover:shadow-md border-l-4 border-l-transparent hover:border-l-primary flex justify-between gap-4"
      >
        {/* LEFT CONTENT */}
        <div className="flex flex-1 flex-col justify-between">
          <div>
            {/* TITLE */}
            <h3 className="text-base font-semibold group-hover:text-primary transition">
              {product.name}
            </h3>

            {/* DESCRIPTION */}
            {(product.description || product.tagline) && (
              <p className="mt-1 min-h-[40px] line-clamp-2 text-sm text-muted-foreground">
                {product.description ?? product.tagline}
              </p>
            )}
          </div>

          {/* TAGS */}
          {product.tags && product.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="
                    rounded-full bg-sky-100
                    px-3 py-1
                    text-xs font-medium
                    text-sky-700
                    dark:bg-sky-900/30
                    dark:text-sky-300
                  "
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT VOTE COLUMN */}
        <div className="flex items-center">
          <div className="flex flex-col items-center justify-center rounded-lg border px-2 py-1">
            <VotingButtons
              hasVoted={hasVoted}
              voteCount={product.voteCount ?? 0}
              productId={product.id}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}



