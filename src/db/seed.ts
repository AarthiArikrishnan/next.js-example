// import "dotenv/config";
// import { drizzle } from "drizzle-orm/neon-http";
// import { products } from "./schema";
// import { allProducts } from "./data";


// const db = drizzle(process.env.DATABASE_URL!);

// async function main() {
//   try {
//     console.log("🌱 Seeding database...");

//     // Clear existing data
//     await db.delete(products);
//     console.log("✅ Cleared existing products");

//     // Insert products from data.ts
//     for (const product of allProducts) {
//       await db.insert(products).values({
//         name: product.name,
//         slug: product.slug,
//         tagline: product.tagline,
//         description: product.description,
//         websiteUrl: product.websiteUrl,
//         tags: product.tags,
//         voteCount: product.voteCount ?? 0,
//         createdAt: product.createdAt,
//         approvedAt: product.approvedAt,
//         status: product.status,
//         submittedBy: product.submittedBy,
      
//       });

//       console.log(
//         `✔ Added product: ${product.name} (${product.voteCount || 0} votes)`
//       );
//     }

//     // Verify inserted products
//     const insertedProducts = await db.select().from(products);

//     console.log(
//       `\n✅ Successfully seeded ${insertedProducts.length} products!`
//     );

//     console.log("\n📦 Products in database:");
//     insertedProducts.forEach((product) => {
//       console.log(
//         ` - ${product.name} | ${product.voteCount} votes`
//       );
//     });
//   } catch (error) {
//     console.error("❌ Error seeding database:", error);
//     process.exit(1);
//   }
// }

// // Run seed
// main()
//   .finally(() => {
//     console.log("\n🌟 Seeding complete!");
//     process.exit(0);
//   });



import "dotenv/config";
import { db } from "./index";        // ✅ USE SAME DB INSTANCE
import { products } from "./schema";
import { allProducts } from "./data";

async function main() {
  try {
    console.log("🌱 Seeding database...");

    // Clear existing data
    await db.delete(products);
    console.log("✅ Cleared existing products");

    // Insert products
    for (const product of allProducts) {
      await db.insert(products).values({
        name: product.name,
        slug: product.slug,
        tagline: product.tagline ?? null,
        description: product.description ?? null,
        websiteUrl: product.websiteUrl ?? null,
        tags: product.tags ?? [],
        voteCount: product.voteCount ?? 0,
        status: product.status ?? "approved",   // ✅ IMPORTANT
        submittedBy: product.submittedBy ?? "anonymous",
        createdAt: product.createdAt,
        approvedAt: product.approvedAt ?? new Date(),
      });

      console.log(`✔ Added product: ${product.name}`);
    }

    const insertedProducts = await db.select().from(products);

    console.log(
      `\n✅ Successfully seeded ${insertedProducts.length} products`
    );
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  } finally {
    console.log("\n🌟 Seeding complete!");
    process.exit(0);
  }
}

main();
