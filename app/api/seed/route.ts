import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    console.log("Starting seed process...");

    // Hapus semua data lama terlebih dahulu
    console.log("Deleting old menu items...");
    await db.menuItem.deleteMany({});

    console.log("Deleting old categories...");
    await db.category.deleteMany({});

    console.log("Creating categories...");
    // Create categories
    const makananCategory = await db.category.create({
      data: {
        name: "Makanan Utama",
        description: "Menu makanan utama restaurant",
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
        isActive: true,
      },
    });

    const minumanCategory = await db.category.create({
      data: {
        name: "Minuman",
        description: "Aneka minuman segar",
        image:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400",
        isActive: true,
      },
    });

    const dessertCategory = await db.category.create({
      data: {
        name: "Dessert",
        description: "Menu penutup yang manis",
        image:
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400",
        isActive: true,
      },
    });

    console.log("Creating menu items...");

    // Ganti createMany dengan loop create untuk kompatibilitas SQLite
    const menuItems = [
      {
        name: "Nasi Goreng",
        description:
          "Nasi goreng spesial dengan telur mata sapi dan ayam suwir",
        price: 35000,
        image:
          "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400",
        categoryId: makananCategory.id,
        isActive: true,
      },
      {
        name: "Mie Ayam",
        description: "Mie ayam dengan pangsit rebus dan goreng",
        price: 28000,
        image:
          "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
        categoryId: makananCategory.id,
        isActive: true,
      },
      {
        name: "Ayam Bakar",
        description: "Ayam bakar dengan sambal dan lalapan",
        price: 45000,
        image:
          "https://images.unsplash.com/photo-1596797048519-1a0b5a4b4d6c?w=400",
        categoryId: makananCategory.id,
        isActive: true,
      },
      {
        name: "Soto Ayam",
        description: "Soto ayam dengan kuah kuning dan telur rebus",
        price: 32000,
        image:
          "https://images.unsplash.com/photo-1574186294446-26f58085a4c5?w=400",
        categoryId: makananCategory.id,
        isActive: true,
      },
      {
        name: "Gado-Gado",
        description: "Sayuran segar dengan bumbu kacang dan kerupuk",
        price: 25000,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
        categoryId: makananCategory.id,
        isActive: true,
      },
      {
        name: "Es Teh Manis",
        description: "Teh manis dingin yang segar",
        price: 8000,
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
        categoryId: minumanCategory.id,
        isActive: true,
      },
      {
        name: "Jus Alpukat",
        description: "Jus alpukat segar dengan susu dan madu",
        price: 18000,
        image:
          "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
        categoryId: minumanCategory.id,
        isActive: true,
      },
      {
        name: "Jus Jeruk",
        description: "Jus jeruk segar tanpa gula",
        price: 15000,
        image:
          "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400",
        categoryId: minumanCategory.id,
        isActive: true,
      },
      {
        name: "Kopi Hitam",
        description: "Kopi hitam panas yang nikmat",
        price: 12000,
        image:
          "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400",
        categoryId: minumanCategory.id,
        isActive: true,
      },
      {
        name: "Es Krim Vanilla",
        description: "Es krim vanilla lembut dengan topping coklat",
        price: 15000,
        image:
          "https://images.unsplash.com/photo-1488900128323-21503983a07a?w=400",
        categoryId: dessertCategory.id,
        isActive: true,
      },
      {
        name: "Pancake",
        description: "Pancake lembut dengan madu dan butter",
        price: 22000,
        image:
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400",
        categoryId: dessertCategory.id,
        isActive: true,
      },
      {
        name: "Puding Coklat",
        description: "Puding coklat dengan vla susu",
        price: 18000,
        image:
          "https://images.unsplash.com/photo-1488900128323-21503983a07a?w=400",
        categoryId: dessertCategory.id,
        isActive: true,
      },
    ];

    // Create items satu per satu (untuk SQLite compatibility)
    for (const item of menuItems) {
      await db.menuItem.create({ data: item });
    }

    console.log("Seed completed successfully!");

    return NextResponse.json({
      message: "Database berhasil diisi dengan data contoh!",
      success: true,
    });
  } catch (error) {
    console.error("❌ Error mengisi database:", error);

    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }

    return NextResponse.json(
      {
        error: "Gagal mengisi database",
        message: error instanceof Error ? error.message : "Unknown error",
        details: JSON.stringify(error, Object.getOwnPropertyNames(error)),
      },
      { status: 500 }
    );
  }
}
