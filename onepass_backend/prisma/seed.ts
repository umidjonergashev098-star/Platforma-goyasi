/* eslint-disable no-console */
import {
  BusinessRole,
  BusinessType,
  NotificationType,
  PaymentType,
  PlanType,
  PrismaClient,
  ProductUnit,
  PromotionType,
  StockMovementType,
  SubscriptionPaymentMethod,
  UserRole,
} from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  console.log('🌱 Seed boshlandi...');

  // ───────────── Tariflar (Flutter mock bilan mos) ─────────────
  const plans: {
    code: PlanType;
    name: string;
    priceMonthly: number;
    features: string[];
    isPopular?: boolean;
    isExclusive?: boolean;
    sortOrder: number;
  }[] = [
    {
      code: PlanType.STANDARD,
      name: 'Standart',
      priceMonthly: 29900,
      features: ['Asosiy chegirmalar', 'Dinamik QR kod', 'Tejash statistikasi'],
      sortOrder: 1,
    },
    {
      code: PlanType.PREMIUM,
      name: 'Pro',
      priceMonthly: 59900,
      features: [
        'Standart imkoniyatlari',
        'Kengaytirilgan statistika',
        'AI tavsiyalar',
        'Karta integratsiyasi',
      ],
      isPopular: true,
      sortOrder: 2,
    },
    {
      code: PlanType.VIP,
      name: 'VIP',
      priceMonthly: 99900,
      features: ['Pro imkoniyatlari', 'Maxsus VIP chegirmalar', 'Prioritet xizmat'],
      sortOrder: 3,
    },
    {
      code: PlanType.EXCLUSIVE,
      name: 'Eksklyuziv',
      priceMonthly: 199900,
      features: ['Barcha imkoniyatlar', 'Shaxsiy menejer', 'Eksklyuziv takliflar'],
      isExclusive: true,
      sortOrder: 4,
    },
  ];

  for (const p of plans) {
    await prisma.plan.upsert({
      where: { code: p.code },
      create: {
        code: p.code,
        name: p.name,
        priceMonthly: p.priceMonthly,
        features: p.features,
        isPopular: p.isPopular ?? false,
        isExclusive: p.isExclusive ?? false,
        sortOrder: p.sortOrder,
      },
      update: {
        name: p.name,
        priceMonthly: p.priceMonthly,
        features: p.features,
        isPopular: p.isPopular ?? false,
        isExclusive: p.isExclusive ?? false,
        sortOrder: p.sortOrder,
      },
    });
  }
  console.log(`✅ ${plans.length} ta tarif`);

  // ───────────── Kategoriyalar ─────────────
  const categories: {
    slug: string;
    nameUz: string;
    nameRu: string;
    nameEn: string;
    icon: string;
    sortOrder: number;
  }[] = [
    { slug: 'cafe', nameUz: 'Kafe va Restoran', nameRu: 'Кафе и Рестораны', nameEn: 'Cafe & Restaurants', icon: 'restaurant', sortOrder: 1 },
    { slug: 'shop', nameUz: "Do'konlar", nameRu: 'Магазины', nameEn: 'Shops', icon: 'shopping_bag', sortOrder: 2 },
    { slug: 'health', nameUz: "Sog'liqni saqlash", nameRu: 'Здоровье', nameEn: 'Healthcare', icon: 'local_hospital', sortOrder: 3 },
    { slug: 'beauty', nameUz: "Go'zallik / Salon", nameRu: 'Красота / Салон', nameEn: 'Beauty / Salon', icon: 'spa', sortOrder: 4 },
    { slug: 'fitness', nameUz: 'Fitnes / Sport', nameRu: 'Фитнес / Спорт', nameEn: 'Fitness / Sport', icon: 'fitness_center', sortOrder: 5 },
    { slug: 'edu', nameUz: "Ta'lim", nameRu: 'Образование', nameEn: 'Education', icon: 'school', sortOrder: 6 },
    { slug: 'auto', nameUz: 'Avtomobil', nameRu: 'Авто', nameEn: 'Auto', icon: 'directions_car', sortOrder: 7 },
    { slug: 'fun', nameUz: "Ko'ngilochar", nameRu: 'Развлечения', nameEn: 'Entertainment', icon: 'celebration', sortOrder: 8 },
    { slug: 'hotel', nameUz: 'Mehmonxona', nameRu: 'Отели', nameEn: 'Hotels', icon: 'hotel', sortOrder: 9 },
    { slug: 'other', nameUz: 'Boshqalar', nameRu: 'Другое', nameEn: 'Other', icon: 'more_horiz', sortOrder: 10 },
  ];

  const categoryIdBySlug = new Map<string, string>();
  for (const c of categories) {
    const cat = await prisma.category.upsert({
      where: { slug: c.slug },
      create: c,
      update: { nameUz: c.nameUz, nameRu: c.nameRu, nameEn: c.nameEn, icon: c.icon, sortOrder: c.sortOrder },
    });
    categoryIdBySlug.set(c.slug, cat.id);
  }
  console.log(`✅ ${categories.length} ta kategoriya`);

  // ───────────── Dinamik demo ma'lumotlarni tozalash ─────────────
  await prisma.transaction.deleteMany();
  await prisma.qrSession.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.review.deleteMany();
  await prisma.story.deleteMany();
  await prisma.promoCode.deleteMany();
  await prisma.promotion.deleteMany();
  await prisma.product.deleteMany();
  await prisma.businessUser.deleteMany();
  await prisma.business.deleteMany();

  // ───────────── Bizneslar (Flutter mock bilan mos) ─────────────
  const businesses: {
    key: string;
    name: string;
    categorySlug: string;
    imageColor: number;
    rating: number;
    reviewCount: number;
    discountPercent: number;
    address: string;
    phone: string;
    lat: number;
    lng: number;
    description: string;
    isNew?: boolean;
    workingHours: Record<string, string>;
  }[] = [
    { key: 'b1', name: 'Caffe Mocco', categorySlug: 'cafe', imageColor: 0xff6d4c41, rating: 4.8, reviewCount: 312, discountPercent: 25, address: "Toshkent sh., Amir Temur ko'chasi 12", phone: '+998901234567', lat: 41.311, lng: 69.279, description: 'Zamonaviy qahvaxona — premium qahva, shirinliklar va shinam muhit.', workingHours: { mon: '09:00-23:00', tue: '09:00-23:00', wed: '09:00-23:00', thu: '09:00-23:00', fri: '09:00-23:00', sat: '10:00-23:00', sun: '10:00-22:00' } },
    { key: 'b2', name: 'Bella Pizza', categorySlug: 'cafe', imageColor: 0xffc62828, rating: 4.6, reviewCount: 198, discountPercent: 30, address: 'Toshkent sh., Bunyodkor 45', phone: '+998901112233', lat: 41.299, lng: 69.24, description: "Italyan oshxonasi — yog'ochda pishirilgan pitsa va makaron.", isNew: true, workingHours: { mon: '10:00-00:00', tue: '10:00-00:00', wed: '10:00-00:00', thu: '10:00-00:00', fri: '10:00-00:00', sat: '10:00-00:00', sun: '10:00-00:00' } },
    { key: 'b3', name: 'Glamour Beauty', categorySlug: 'beauty', imageColor: 0xffad1457, rating: 4.9, reviewCount: 421, discountPercent: 20, address: 'Toshkent sh., Shota Rustaveli 18', phone: '+998935556677', lat: 41.301, lng: 69.27, description: 'Soch, manikyur, kosmetologiya — professional ustalar.', workingHours: { mon: '08:00-21:00', tue: '08:00-21:00', wed: '08:00-21:00', thu: '08:00-21:00', fri: '08:00-21:00', sat: '09:00-20:00', sun: '09:00-18:00' } },
    { key: 'b4', name: 'PowerGym Fitness', categorySlug: 'fitness', imageColor: 0xff1565c0, rating: 4.7, reviewCount: 156, discountPercent: 15, address: 'Toshkent sh., Chilonzor 9-kvartal', phone: '+998977778899', lat: 41.285, lng: 69.204, description: "Zamonaviy jihozlar, shaxsiy murabbiylar va guruh mashg'ulotlari.", workingHours: { mon: '06:00-23:00', tue: '06:00-23:00', wed: '06:00-23:00', thu: '06:00-23:00', fri: '06:00-23:00', sat: '08:00-22:00', sun: '08:00-20:00' } },
    { key: 'b5', name: 'MediLab Klinika', categorySlug: 'health', imageColor: 0xff00838f, rating: 4.85, reviewCount: 274, discountPercent: 10, address: 'Toshkent sh., Yunusobod 4-mavze', phone: '+998901239988', lat: 41.36, lng: 69.289, description: 'Laboratoriya tahlillari, shifokor maslahati, diagnostika.', isNew: true, workingHours: { mon: '08:00-20:00', tue: '08:00-20:00', wed: '08:00-20:00', thu: '08:00-20:00', fri: '08:00-20:00', sat: '09:00-18:00', sun: '09:00-15:00' } },
    { key: 'b6', name: 'TechStore', categorySlug: 'shop', imageColor: 0xff455a64, rating: 4.5, reviewCount: 89, discountPercent: 12, address: "Toshkent sh., Mirzo Ulug'bek 3", phone: '+998901230011', lat: 41.32, lng: 69.33, description: 'Elektronika, aksessuarlar va maishiy texnika.', workingHours: { mon: '10:00-22:00', tue: '10:00-22:00', wed: '10:00-22:00', thu: '10:00-22:00', fri: '10:00-22:00', sat: '10:00-22:00', sun: '11:00-21:00' } },
  ];

  const businessIdByKey = new Map<string, string>();
  const typeBySlug: Record<string, BusinessType> = {
    cafe: BusinessType.CAFE_RESTAURANT,
    beauty: BusinessType.SERVICE,
    fitness: BusinessType.SERVICE,
    health: BusinessType.PHARMACY,
    shop: BusinessType.GENERAL,
  };
  for (const b of businesses) {
    const created = await prisma.business.create({
      data: {
        name: b.name,
        categoryId: categoryIdBySlug.get(b.categorySlug)!,
        type: typeBySlug[b.categorySlug] ?? BusinessType.GENERAL,
        imageColor: b.imageColor,
        rating: b.rating,
        reviewCount: b.reviewCount,
        discountPercent: b.discountPercent,
        address: b.address,
        phone: b.phone,
        lat: b.lat,
        lng: b.lng,
        description: b.description,
        isNew: b.isNew ?? false,
        verified: true,
        status: 'ACTIVE',
        workingHours: b.workingHours,
      },
    });
    businessIdByKey.set(b.key, created.id);
  }
  console.log(`✅ ${businesses.length} ta biznes`);

  // ───────────── Biznes egasi + "Caffe Mocco"ni unga biriktirish ─────────────
  const owner = await prisma.user.upsert({
    where: { phone: '+998901112233' },
    create: {
      phone: '+998901112233',
      name: 'Jahongir',
      surname: 'Egamberdiyev',
      role: UserRole.BUSINESS_OWNER,
      verified: true,
    },
    update: { role: UserRole.BUSINESS_OWNER, name: 'Jahongir', surname: 'Egamberdiyev' },
  });
  const moccoId = businessIdByKey.get('b1')!;
  await prisma.business.update({ where: { id: moccoId }, data: { ownerId: owner.id } });

  // Mahsulotlar (cafe — porsiya/dona/kg)
  const moccoProducts: {
    name: string;
    price: number;
    cost: number;
    unit: ProductUnit;
    barcode: string;
    stock: number;
    min: number;
    category: string;
  }[] = [
    { name: 'Kapuchino', price: 28000, cost: 12000, unit: ProductUnit.PORTION, barcode: '4780001', stock: 999, min: 0, category: 'Ichimliklar' },
    { name: 'Latte', price: 30000, cost: 13000, unit: ProductUnit.PORTION, barcode: '4780002', stock: 999, min: 0, category: 'Ichimliklar' },
    { name: 'Tiramisu', price: 42000, cost: 22000, unit: ProductUnit.PIECE, barcode: '4780003', stock: 24, min: 5, category: 'Shirinliklar' },
    { name: 'Klub sendvich', price: 55000, cost: 30000, unit: ProductUnit.PIECE, barcode: '4780004', stock: 18, min: 5, category: 'Taomlar' },
    { name: "Qahva doni (ombor)", price: 0, cost: 90000, unit: ProductUnit.KG, barcode: '4780006', stock: 12.5, min: 3, category: 'Xomashyo' },
  ];
  const moccoProductIds: string[] = [];
  for (const p of moccoProducts) {
    const created = await prisma.product.create({
      data: {
        businessId: moccoId,
        nameUz: p.name,
        price: p.price,
        costPrice: p.cost,
        unit: p.unit,
        barcode: p.barcode,
        stock: p.stock,
        minStock: p.min,
        category: p.category,
      },
    });
    moccoProductIds.push(created.id);
  }

  // Yetkazib beruvchi + prixod (kirim) harakatlari
  const moccoSupplier = await prisma.supplier.create({
    data: { businessId: moccoId, name: 'Coffee Import LLC', phone: '+998901002030' },
  });
  await prisma.stockMovement.create({
    data: {
      businessId: moccoId,
      productId: moccoProductIds[4],
      type: StockMovementType.RECEIVING,
      qty: 15,
      costPrice: 90000,
      supplierId: moccoSupplier.id,
    },
  });
  await prisma.stockMovement.create({
    data: {
      businessId: moccoId,
      productId: moccoProductIds[2],
      type: StockMovementType.WRITEOFF,
      qty: -2,
      reason: 'Muddati o\'tgan',
    },
  });

  // Xodimlar (business_users)
  const staff = [
    { phone: '+998907771122', name: 'Nodira Yusupova', role: BusinessRole.MANAGER },
    { phone: '+998934445566', name: 'Bekzod Aliyev', role: BusinessRole.CASHIER },
    { phone: '+998943332211', name: 'Malika Sobirova', role: BusinessRole.CASHIER },
  ];
  for (const s of staff) {
    const u = await prisma.user.upsert({
      where: { phone: s.phone },
      create: {
        phone: s.phone,
        name: s.name,
        role: s.role === BusinessRole.MANAGER ? UserRole.MANAGER : UserRole.CASHIER,
      },
      update: { name: s.name },
    });
    await prisma.businessUser.create({
      data: { businessId: moccoId, userId: u.id, role: s.role, createdById: owner.id },
    });
  }

  // Qo'shimcha mijozlar + tranzaksiyalar (dashboard statistikasi uchun)
  const extraCustomers = [
    { phone: '+998900000011', name: 'Dilnoza Rahimova' },
    { phone: '+998900000012', name: 'Sardor Maxmudov' },
    { phone: '+998900000013', name: 'Kamola Tosheva' },
    { phone: '+998900000014', name: 'Jasur Xolmatov' },
  ];
  const custIds: string[] = [];
  for (const c of extraCustomers) {
    const u = await prisma.user.upsert({
      where: { phone: c.phone },
      create: { phone: c.phone, name: c.name },
      update: {},
    });
    custIds.push(u.id);
  }
  const payTypes = [PaymentType.CASH, PaymentType.CARD, PaymentType.QR];
  for (let i = 0; i < 48; i++) {
    const cust = custIds[i % custIds.length];
    const amount = 25000 + Math.floor(Math.random() * 120000);
    const discount = Math.round(amount * 0.25);
    const daysAgo = Math.floor(Math.random() * 7);
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    d.setHours(9 + Math.floor(Math.random() * 12), Math.floor(Math.random() * 60), 0, 0);
    await prisma.transaction.create({
      data: {
        userId: cust,
        businessId: moccoId,
        amount,
        discountAmount: discount,
        paymentType: payTypes[i % 3],
        createdAt: d,
      },
    });
  }
  console.log('✅ biznes egasi (+998901112233) + mahsulotlar + xodimlar + tranzaksiyalar');

  // ───────────── Aksiyalar ─────────────
  const promotions: {
    businessKey: string;
    type: PromotionType;
    discountPct: number;
    title: string;
    description: string;
    imageColor: number;
    likes: number;
  }[] = [
    { businessKey: 'b2', type: PromotionType.GIFT, discountPct: 50, title: "Ikkinchi pitsa sovg'a!", description: 'Har qanday katta pitsaga ikkinchisi bepul. Faqat shu hafta.', imageColor: 0xffc62828, likes: 540 },
    { businessKey: 'b3', type: PromotionType.DISCOUNT, discountPct: 20, title: 'Manikyurga 20% chegirma', description: 'OnePass obunachilariga maxsus taklif.', imageColor: 0xffad1457, likes: 318 },
    { businessKey: 'b4', type: PromotionType.DISCOUNT, discountPct: 15, title: 'Yillik abonement — 15% off', description: "Sog'lom hayotni bugun boshlang.", imageColor: 0xff1565c0, likes: 211 },
    { businessKey: 'b6', type: PromotionType.CASHBACK, discountPct: 12, title: 'AirPods Pro — yangi narx', description: "OnePass kartangiz bilan qo'shimcha 12% chegirma.", imageColor: 0xff455a64, likes: 167 },
  ];
  for (const p of promotions) {
    await prisma.promotion.create({
      data: {
        businessId: businessIdByKey.get(p.businessKey)!,
        type: p.type,
        discountPct: p.discountPct,
        titleUz: p.title,
        description: p.description,
        imageColor: p.imageColor,
        likes: p.likes,
        status: 'ACTIVE',
        startsAt: new Date(),
        endsAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`✅ ${promotions.length} ta aksiya`);

  // ───────────── Demo foydalanuvchi ─────────────
  const user = await prisma.user.upsert({
    where: { phone: '+998901234567' },
    create: { phone: '+998901234567', name: 'Aziz', surname: 'Karimov', verified: true },
    update: { name: 'Aziz', surname: 'Karimov', verified: true },
  });

  await prisma.subscription.deleteMany({ where: { userId: user.id } });
  await prisma.notification.deleteMany({ where: { userId: user.id } });

  await prisma.subscription.create({
    data: {
      userId: user.id,
      plan: PlanType.PREMIUM,
      price: 59900,
      paymentMethod: SubscriptionPaymentMethod.PAYME,
      startsAt: new Date(),
      endsAt: new Date(Date.now() + 9 * 24 * 60 * 60 * 1000),
      isActive: true,
    },
  });

  // ───────────── Demo tranzaksiyalar (statistika uchun) ─────────────
  const txData: { businessKey: string; amount: number; discount: number; type: PaymentType; daysAgo: number }[] = [
    { businessKey: 'b1', amount: 45000, discount: 13500, type: PaymentType.CARD, daysAgo: 0 },
    { businessKey: 'b2', amount: 78000, discount: 23400, type: PaymentType.CASH, daysAgo: 1 },
    { businessKey: 'b3', amount: 120000, discount: 24000, type: PaymentType.CARD, daysAgo: 4 },
    { businessKey: 'b6', amount: 350000, discount: 42000, type: PaymentType.QR, daysAgo: 9 },
    { businessKey: 'b1', amount: 38000, discount: 9500, type: PaymentType.CASH, daysAgo: 40 },
    { businessKey: 'b4', amount: 250000, discount: 37500, type: PaymentType.CARD, daysAgo: 70 },
  ];
  for (const t of txData) {
    await prisma.transaction.create({
      data: {
        userId: user.id,
        businessId: businessIdByKey.get(t.businessKey)!,
        amount: t.amount,
        discountAmount: t.discount,
        paymentType: t.type,
        createdAt: new Date(Date.now() - t.daysAgo * 24 * 60 * 60 * 1000),
      },
    });
  }
  console.log(`✅ ${txData.length} ta tranzaksiya`);

  // ───────────── Sevimlilar ─────────────
  for (const key of ['b1', 'b3']) {
    await prisma.favorite.create({
      data: { userId: user.id, businessId: businessIdByKey.get(key)! },
    });
  }

  // ───────────── Bildirishnomalar ─────────────
  const notifications: { type: NotificationType; title: string; body: string }[] = [
    { type: NotificationType.PROMO, title: 'Bella Pizza yangi aksiya', body: '30% chegirma — faqat shu hafta davomida amal qiladi!' },
    { type: NotificationType.REVIEW, title: "Caffe Mocco da xizmatingiz qanday bo'ldi?", body: 'Bahoning va boshqalarga yordam bering.' },
    { type: NotificationType.SUBSCRIPTION, title: 'Obunangiz 3 kun ichida tugaydi', body: 'Uzluksiz chegirmalardan foydalanish uchun yangilang.' },
    { type: NotificationType.FRIEND, title: "Aziz OnePass ga qo'shildi!", body: 'Taklifingiz uchun 50 bonus ball oldingiz.' },
  ];
  for (const n of notifications) {
    await prisma.notification.create({ data: { userId: user.id, ...n } });
  }
  console.log(`✅ demo foydalanuvchi: +998901234567 (OTP dev kod: 123456)`);

  // ───────────── Boshqa biznes turlari: oziq-ovqat va kiyim ─────────────
  async function createTypedBusiness(opts: {
    name: string;
    type: BusinessType;
    categorySlug: string;
    ownerPhone: string;
    ownerName: string;
    lat: number;
    lng: number;
    address: string;
    discount: number;
    imageColor: number;
    supplier: string;
    products: {
      name: string;
      price: number;
      cost: number;
      unit: ProductUnit;
      stock: number;
      min: number;
      barcode?: string;
      sku?: string;
      size?: string;
      color?: string;
      category: string;
    }[];
  }) {
    const bizOwner = await prisma.user.upsert({
      where: { phone: opts.ownerPhone },
      create: { phone: opts.ownerPhone, name: opts.ownerName, role: UserRole.BUSINESS_OWNER, verified: true },
      update: { role: UserRole.BUSINESS_OWNER, name: opts.ownerName },
    });
    const biz = await prisma.business.create({
      data: {
        name: opts.name,
        type: opts.type,
        categoryId: categoryIdBySlug.get(opts.categorySlug)!,
        ownerId: bizOwner.id,
        discountPercent: opts.discount,
        imageColor: opts.imageColor,
        lat: opts.lat,
        lng: opts.lng,
        address: opts.address,
        rating: 4.5,
        verified: true,
        status: 'ACTIVE',
      },
    });
    const sup = await prisma.supplier.create({
      data: { businessId: biz.id, name: opts.supplier },
    });
    for (const p of opts.products) {
      const created = await prisma.product.create({
        data: {
          businessId: biz.id,
          nameUz: p.name,
          price: p.price,
          costPrice: p.cost,
          unit: p.unit,
          stock: p.stock,
          minStock: p.min,
          barcode: p.barcode,
          sku: p.sku,
          size: p.size,
          color: p.color,
          category: p.category,
        },
      });
      await prisma.stockMovement.create({
        data: {
          businessId: biz.id,
          productId: created.id,
          type: StockMovementType.RECEIVING,
          qty: p.stock,
          costPrice: p.cost,
          supplierId: sup.id,
        },
      });
    }
  }

  await createTypedBusiness({
    name: 'Oila Market',
    type: BusinessType.GROCERY,
    categorySlug: 'shop',
    ownerPhone: '+998901112255',
    ownerName: 'Oybek',
    lat: 41.31,
    lng: 69.25,
    address: 'Toshkent sh., Chilonzor',
    discount: 10,
    imageColor: 0xff2e7d32,
    supplier: 'Oziq-ovqat Baza',
    products: [
      { name: 'Olma', price: 18000, cost: 12000, unit: ProductUnit.KG, stock: 45.5, min: 10, barcode: '2000001', category: 'Mevalar' },
      { name: 'Non', price: 4000, cost: 2500, unit: ProductUnit.PIECE, stock: 120, min: 20, barcode: '2000002', category: 'Nonbop' },
      { name: 'Sut 1L', price: 12000, cost: 9000, unit: ProductUnit.LITER, stock: 60, min: 15, barcode: '2000003', category: 'Sut mahsulotlari' },
      { name: 'Shakar', price: 13000, cost: 10000, unit: ProductUnit.KG, stock: 80, min: 20, barcode: '2000004', category: 'Bakaleya' },
      { name: 'Tuxum (10 dona)', price: 16000, cost: 12000, unit: ProductUnit.PACK, stock: 35, min: 10, barcode: '2000005', category: 'Sut mahsulotlari' },
    ],
  });

  await createTypedBusiness({
    name: 'ModaStyle',
    type: BusinessType.CLOTHING,
    categorySlug: 'other',
    ownerPhone: '+998901112266',
    ownerName: 'Madina',
    lat: 41.33,
    lng: 69.28,
    address: 'Toshkent sh., Yunusobod',
    discount: 15,
    imageColor: 0xff6a1b9a,
    supplier: 'Textile Group',
    products: [
      { name: "Ko'ylak", price: 220000, cost: 140000, unit: ProductUnit.PIECE, stock: 12, min: 3, sku: 'KYL-M-BLK', size: 'M', color: 'Qora', category: 'Erkaklar' },
      { name: 'Shim', price: 280000, cost: 180000, unit: ProductUnit.PIECE, stock: 8, min: 2, sku: 'SHM-32-BLU', size: '32', color: "Ko'k", category: 'Erkaklar' },
      { name: 'Futbolka', price: 120000, cost: 70000, unit: ProductUnit.PIECE, stock: 25, min: 5, sku: 'FTB-L-WHT', size: 'L', color: 'Oq', category: 'Ayollar' },
    ],
  });
  console.log('✅ Oila Market (oziq-ovqat, +998901112255) va ModaStyle (kiyim, +998901112266)');

  console.log('🌱 Seed tugadi!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
