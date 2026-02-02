// import { InferSelectModel } from "drizzle-orm";
// import { products } from "../public/db/schema";
// import Products from "@/app/products/[slug]/page";
// export type FormState = {
//     success: boolean;
//     error?: Record<string,string[]>;
//     message: string;
// };



// export type Product = InferSelectModel<typeof Products>;





import { InferSelectModel } from "drizzle-orm";
import { products } from "@/db/schema";

export type FormState = {
  success: boolean;
  error?: Record<string, string[]>;
  message: string;
};

export type ProductType = InferSelectModel<typeof products>;
