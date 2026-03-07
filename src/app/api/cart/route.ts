import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getExchangeRate, calculateUSDPrice } from "@/lib/currency";
import { Prisma } from "@prisma/client";

// شكل البيانات التي سيتم جلبها مع السلة
const cartInclude = Prisma.validator<Prisma.CartInclude>()({
  items: {
    include: {
      product: true,
      variant: true,
      package: true,
      packageVariant: {
        include: {
          items: {
            include: {
              productVariant: {
                include: {
                  product: true,
                },
              },
            },
          },
        },
      },
    },
  },
});

// نوع السلة مع العناصر
type CartWithItems = Prisma.CartGetPayload<{
  include: typeof cartInclude;
}>;

// ======================
// GET CART
// ======================
export async function GET() {
  try {
    const session = await auth();

    // لو المستخدم غير مسجل دخول
    if (!session?.user?.id) {
      return NextResponse.json({ items: [] });
    }

    const userId = session.user.id;

    const rate = await getExchangeRate();

    let cart = (await prisma.cart.findUnique({
      where: { userId },
      include: cartInclude,
    })) as CartWithItems | null;

    // إنشاء سلة لو لم توجد
    if (!cart) {
      cart = (await prisma.cart.create({
        data: {
          userId: userId,
        },
        include: cartInclude,
      })) as CartWithItems;
    }

    const cartWithUSD = {
      ...cart,
      items: cart.items.map((item) => {
        let priceEGP = 0;
        let name = "";
        let image = "";

        if (item.productId && item.variant) {
          priceEGP = item.variant.price;
          name = item.product?.name || "منتج";
          image = item.product?.images?.[0] || "";
        } else if (item.packageId && item.packageVariant) {
          priceEGP = item.packageVariant.price;
          name = item.package?.name || "باقة";
          image = item.package?.images?.[0] || "";
        }

        return {
          ...item,
          priceEGP,
          priceUSD: calculateUSDPrice(priceEGP, rate),
          name,
          image,
        };
      }),
    };

    return NextResponse.json(cartWithUSD);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "حدث خطأ أثناء جلب السلة" },
      { status: 500 }
    );
  }
}

// ======================
// ADD TO CART
// ======================
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "يجب تسجيل الدخول أولاً" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    const body = await request.json();

    const {
      productId,
      variantId,
      packageId,
      packageVariantId,
      quantity,
    } = body;

    const isProduct = !!productId;
    const isPackage = !!packageId;

    if (!isProduct && !isPackage) {
      return NextResponse.json(
        { error: "بيانات غير صحيحة" },
        { status: 400 }
      );
    }

    let cart = await prisma.cart.findUnique({
      where: { userId },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId },
      });
    }

    let existingItem;

    if (isProduct) {
      existingItem = await prisma.cartItem.findFirst({
        where: {
          cartId: cart.id,
          variantId,
        },
      });
    } else {
      existingItem = await prisma.cartItem.findFirst({
        where: {
          cartId: cart.id,
          packageVariantId,
        },
      });
    }

    if (existingItem) {
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + (quantity || 1),
        },
      });

      return NextResponse.json(updatedItem);
    }

    const cartItem = await prisma.cartItem.create({
      data: {
        cartId: cart.id,
        productId: isProduct ? productId : null,
        variantId: isProduct ? variantId : null,
        packageId: isPackage ? packageId : null,
        packageVariantId: isPackage ? packageVariantId : null,
        quantity: quantity || 1,
      },
    });

    return NextResponse.json(cartItem);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "حدث خطأ أثناء إضافة العنصر للسلة" },
      { status: 500 }
    );
  }
}