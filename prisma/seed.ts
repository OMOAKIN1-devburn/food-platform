import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { vendor, categories, menuItems } from "../src/data/sample-menu";

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DIRECT_URL }),
});

async function main() {
  const vendorData = {
    name: vendor.name,
    headline: vendor.headline,
    subheadline: vendor.subheadline,
    heroImage: vendor.heroImage,
    phone: vendor.phone,
    whatsapp: vendor.whatsapp,
    address: vendor.address,
    hours: vendor.hours,
    isOpen: vendor.isOpen,
    deliveryFeeKobo: vendor.deliveryFeeKobo,
    serviceFeeKobo: vendor.serviceFeeKobo,
    payOnDeliveryEnabled: vendor.payOnDeliveryEnabled,
  };

  const v = await prisma.vendor.upsert({
    where: { slug: vendor.slug },
    update: vendorData,
    create: { slug: vendor.slug, ...vendorData },
  });

  for (const c of categories) {
    await prisma.category.upsert({
      where: { id: c.id },
      update: { name: c.name, sortOrder: c.sortOrder },
      create: {
        id: c.id,
        vendorId: v.id,
        name: c.name,
        sortOrder: c.sortOrder,
      },
    });
  }

  for (const [index, item] of menuItems.entries()) {
    const data = {
      name: item.name,
      description: item.description,
      prepInfo: item.prepInfo ?? null,
      priceKobo: item.priceKobo,
      image: item.image,
      isPopular: item.isPopular,
      isAvailable: item.isAvailable,
      sortOrder: index,
    };
    await prisma.menuItem.upsert({
      where: { id: item.id },
      update: data,
      create: {
        id: item.id,
        vendorId: v.id,
        categoryId: item.categoryId,
        ...data,
      },
    });
  }

  console.log(
    `Seeded ${categories.length} categories and ${menuItems.length} items`,
  );
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
