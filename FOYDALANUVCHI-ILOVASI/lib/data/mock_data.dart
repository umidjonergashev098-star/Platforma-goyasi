import 'package:flutter/material.dart';

import 'models/business_model.dart';
import 'models/category_model.dart';
import 'models/content_models.dart';
import 'models/subscription_plan.dart';
import 'models/transaction_model.dart';

/// Demo (mock) ma'lumotlar — backend ulanmaguncha UI'ni to'liq ko'rsatish uchun.
///
/// Keyinchalik bular `dio` orqali REST API javoblari bilan almashtiriladi.
abstract class MockData {
  static const List<CategoryModel> categories = <CategoryModel>[
    CategoryModel(id: 'cafe', name: 'Kafe va Restoran', icon: Icons.restaurant_rounded, businessCount: 124),
    CategoryModel(id: 'shop', name: "Do'konlar", icon: Icons.shopping_bag_outlined, businessCount: 86),
    CategoryModel(id: 'health', name: 'Sog\'liqni saqlash', icon: Icons.local_hospital_outlined, businessCount: 41),
    CategoryModel(id: 'beauty', name: 'Go\'zallik / Salon', icon: Icons.spa_outlined, businessCount: 58),
    CategoryModel(id: 'fitness', name: 'Fitnes / Sport', icon: Icons.fitness_center_rounded, businessCount: 33),
    CategoryModel(id: 'edu', name: 'Ta\'lim', icon: Icons.school_outlined, businessCount: 27),
    CategoryModel(id: 'auto', name: 'Avtomobil', icon: Icons.directions_car_filled_outlined, businessCount: 19),
    CategoryModel(id: 'fun', name: 'Ko\'ngilochar', icon: Icons.celebration_outlined, businessCount: 22),
    CategoryModel(id: 'hotel', name: 'Mehmonxona', icon: Icons.hotel_outlined, businessCount: 12),
    CategoryModel(id: 'other', name: 'Boshqalar', icon: Icons.more_horiz_rounded, businessCount: 47),
  ];

  static const List<BusinessModel> businesses = <BusinessModel>[
    BusinessModel(
      id: 'b1',
      name: 'Caffe Mocco',
      categoryId: 'cafe',
      categoryName: 'Kafe va Restoran',
      imageColor: 0xFF6D4C41,
      rating: 4.8,
      reviewCount: 312,
      discountPercent: 25,
      distanceMeters: 480,
      address: "Toshkent sh., Amir Temur ko'chasi 12",
      phone: '+998901234567',
      lat: 41.311,
      lng: 69.279,
      isOpen: true,
      todayHours: '09:00 - 23:00',
      description: 'Zamonaviy qahvaxona — premium qahva, shirinliklar va shinam muhit.',
    ),
    BusinessModel(
      id: 'b2',
      name: 'Bella Pizza',
      categoryId: 'cafe',
      categoryName: 'Kafe va Restoran',
      imageColor: 0xFFC62828,
      rating: 4.6,
      reviewCount: 198,
      discountPercent: 30,
      distanceMeters: 1200,
      address: "Toshkent sh., Bunyodkor 45",
      phone: '+998901112233',
      lat: 41.299,
      lng: 69.24,
      isOpen: true,
      todayHours: '10:00 - 00:00',
      description: 'Italyan oshxonasi — yog\'ochda pishirilgan pitsa va makaron.',
      isNew: true,
    ),
    BusinessModel(
      id: 'b3',
      name: 'Glamour Beauty',
      categoryId: 'beauty',
      categoryName: 'Go\'zallik / Salon',
      imageColor: 0xFFAD1457,
      rating: 4.9,
      reviewCount: 421,
      discountPercent: 20,
      distanceMeters: 760,
      address: "Toshkent sh., Shota Rustaveli 18",
      phone: '+998935556677',
      lat: 41.301,
      lng: 69.27,
      isOpen: true,
      todayHours: '08:00 - 21:00',
      description: 'Soch, manikyur, kosmetologiya — professional ustalar.',
    ),
    BusinessModel(
      id: 'b4',
      name: 'PowerGym Fitness',
      categoryId: 'fitness',
      categoryName: 'Fitnes / Sport',
      imageColor: 0xFF1565C0,
      rating: 4.7,
      reviewCount: 156,
      discountPercent: 15,
      distanceMeters: 2100,
      address: "Toshkent sh., Chilonzor 9-kvartal",
      phone: '+998977778899',
      lat: 41.285,
      lng: 69.204,
      isOpen: false,
      todayHours: '06:00 - 23:00',
      description: 'Zamonaviy jihozlar, shaxsiy murabbiylar va guruh mashg\'ulotlari.',
    ),
    BusinessModel(
      id: 'b5',
      name: 'MediLab Klinika',
      categoryId: 'health',
      categoryName: 'Sog\'liqni saqlash',
      imageColor: 0xFF00838F,
      rating: 4.85,
      reviewCount: 274,
      discountPercent: 10,
      distanceMeters: 1500,
      address: "Toshkent sh., Yunusobod 4-mavze",
      phone: '+998901239988',
      lat: 41.36,
      lng: 69.289,
      isOpen: true,
      todayHours: '08:00 - 20:00',
      description: 'Laboratoriya tahlillari, shifokor maslahati, diagnostika.',
      isNew: true,
    ),
    BusinessModel(
      id: 'b6',
      name: 'TechStore',
      categoryId: 'shop',
      categoryName: "Do'konlar",
      imageColor: 0xFF455A64,
      rating: 4.5,
      reviewCount: 89,
      discountPercent: 12,
      distanceMeters: 900,
      address: "Toshkent sh., Mirzo Ulug'bek 3",
      phone: '+998901230011',
      lat: 41.32,
      lng: 69.33,
      isOpen: true,
      todayHours: '10:00 - 22:00',
      description: 'Elektronika, aksessuarlar va maishiy texnika.',
    ),
  ];

  static const List<StoryModel> stories = <StoryModel>[
    StoryModel(id: 's1', businessId: 'b1', businessName: 'Caffe Mocco', avatarColor: 0xFF6D4C41),
    StoryModel(id: 's2', businessId: 'b3', businessName: 'Glamour', avatarColor: 0xFFAD1457),
    StoryModel(id: 's3', businessId: 'b2', businessName: 'Bella Pizza', avatarColor: 0xFFC62828),
    StoryModel(id: 's4', businessId: 'b4', businessName: 'PowerGym', avatarColor: 0xFF1565C0, seen: true),
    StoryModel(id: 's5', businessId: 'b6', businessName: 'TechStore', avatarColor: 0xFF455A64, seen: true),
    StoryModel(id: 's6', businessId: 'b5', businessName: 'MediLab', avatarColor: 0xFF00838F),
  ];

  static const List<PromotionModel> banners = <PromotionModel>[
    PromotionModel(
      id: 'pr1',
      businessId: 'b2',
      businessName: 'Bella Pizza',
      type: PromotionType.banner,
      title: 'Ikkinchi pitsa sovg\'a!',
      description: 'Har qanday katta pitsaga ikkinchisi bepul. Faqat shu hafta.',
      gradientColors: <int>[0xFFC62828, 0xFF7B1FA2],
      likes: 540,
      discountPercent: 50,
    ),
    PromotionModel(
      id: 'pr2',
      businessId: 'b3',
      businessName: 'Glamour Beauty',
      type: PromotionType.banner,
      title: 'Manikyurga 20% chegirma',
      description: 'OnePass obunachilariga maxsus taklif.',
      gradientColors: <int>[0xFFAD1457, 0xFFC9A84C],
      likes: 318,
      discountPercent: 20,
    ),
    PromotionModel(
      id: 'pr3',
      businessId: 'b4',
      businessName: 'PowerGym',
      type: PromotionType.banner,
      title: 'Yillik abonement — 15% off',
      description: 'Sog\'lom hayotni bugun boshlang.',
      gradientColors: <int>[0xFF1565C0, 0xFF00838F],
      likes: 211,
      discountPercent: 15,
    ),
  ];

  static const List<PromotionModel> promotions = <PromotionModel>[
    ...banners,
    PromotionModel(
      id: 'pr4',
      businessId: 'b1',
      businessName: 'Caffe Mocco',
      type: PromotionType.post,
      title: 'Yangi mavsumiy menyu',
      description: 'Kuzgi maxsus qahvalar va shirinliklar endi menyuda.',
      gradientColors: <int>[0xFF6D4C41, 0xFF3E2723],
      likes: 432,
    ),
    PromotionModel(
      id: 'pr5',
      businessId: 'b6',
      businessName: 'TechStore',
      type: PromotionType.video,
      title: 'AirPods Pro — yangi narx',
      description: 'OnePass kartangiz bilan qo\'shimcha 12% chegirma.',
      gradientColors: <int>[0xFF455A64, 0xFF263238],
      likes: 167,
      discountPercent: 12,
    ),
    PromotionModel(
      id: 'pr6',
      businessId: 'b5',
      businessName: 'MediLab',
      type: PromotionType.contest,
      title: 'Bepul tekshiruv konkursi',
      description: 'Storis joylang va g\'olib bo\'ling!',
      gradientColors: <int>[0xFF00838F, 0xFF004D40],
      likes: 98,
    ),
  ];

  static const List<SubscriptionPlan> plans = <SubscriptionPlan>[
    SubscriptionPlan(
      id: 'standard',
      name: 'Standart',
      priceMonthly: 29900,
      features: <String>[
        'Asosiy chegirmalar',
        'Dinamik QR kod',
        'Tejash statistikasi',
      ],
    ),
    SubscriptionPlan(
      id: 'pro',
      name: 'Pro',
      priceMonthly: 59900,
      isPopular: true,
      features: <String>[
        'Standart imkoniyatlari',
        'Kengaytirilgan statistika',
        'AI tavsiyalar',
        'Karta integratsiyasi',
      ],
    ),
    SubscriptionPlan(
      id: 'vip',
      name: 'VIP',
      priceMonthly: 99900,
      features: <String>[
        'Pro imkoniyatlari',
        'Maxsus VIP chegirmalar',
        'Prioritet xizmat',
      ],
    ),
    SubscriptionPlan(
      id: 'exclusive',
      name: 'Eksklyuziv',
      priceMonthly: 199900,
      isExclusive: true,
      features: <String>[
        'Barcha imkoniyatlar',
        'Shaxsiy menejer',
        'Eksklyuziv takliflar',
      ],
    ),
  ];

  static const List<AppNotification> notifications = <AppNotification>[
    AppNotification(
      id: 'n1',
      type: NotificationType.promo,
      title: 'Bella Pizza yangi aksiya',
      body: '30% chegirma — faqat shu hafta davomida amal qiladi!',
      timeLabel: '5 daqiqa oldin',
    ),
    AppNotification(
      id: 'n2',
      type: NotificationType.review,
      title: 'Caffe Mocco da xizmatingiz qanday bo\'ldi?',
      body: 'Bahoning va boshqalarga yordam bering.',
      timeLabel: '1 soat oldin',
    ),
    AppNotification(
      id: 'n3',
      type: NotificationType.subscription,
      title: 'Obunangiz 3 kun ichida tugaydi',
      body: 'Uzluksiz chegirmalardan foydalanish uchun yangilang.',
      timeLabel: 'Kecha',
      read: true,
    ),
    AppNotification(
      id: 'n4',
      type: NotificationType.friend,
      title: 'Aziz OnePass ga qo\'shildi!',
      body: 'Taklifingiz uchun 50 bonus ball oldingiz.',
      timeLabel: '2 kun oldin',
      read: true,
    ),
  ];

  static const List<TransactionModel> transactions = <TransactionModel>[
    TransactionModel(id: 't1', businessName: 'Caffe Mocco', amount: 45000, discountAmount: 13500, paymentType: PaymentType.card, dateLabel: 'Bugun, 14:20'),
    TransactionModel(id: 't2', businessName: 'Bella Pizza', amount: 78000, discountAmount: 23400, paymentType: PaymentType.cash, dateLabel: 'Kecha, 19:45'),
    TransactionModel(id: 't3', businessName: 'Glamour Beauty', amount: 120000, discountAmount: 24000, paymentType: PaymentType.card, dateLabel: '01.06.2026'),
    TransactionModel(id: 't4', businessName: 'TechStore', amount: 350000, discountAmount: 42000, paymentType: PaymentType.qr, dateLabel: '28.05.2026'),
  ];

  // Asosiy ekran ko'rsatkichlari (demo)
  static const int monthlySavingsCash = 80000;
  static const int monthlySavingsCard = 72000;
  static int get monthlySavingsTotal => monthlySavingsCash + monthlySavingsCard;
  static const int monthlyUsageCount = 18;
  static const int favoritesCount = 12;

  // Oylik tejash diagrammasi uchun (so'm, ming)
  static const List<double> monthlySavingsChart = <double>[45, 80, 65, 120, 95, 152];
  static const List<String> chartMonths = <String>['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn'];
}
