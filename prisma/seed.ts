import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database for Hamza Perfumes...");

  // 1. Create Default Admin User
  const adminPassword = await bcrypt.hash("admin123456", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@hamzaperfumes.com" },
    update: {},
    create: {
      email: "admin@hamzaperfumes.com",
      name: "حمزه - مدير المتجر",
      password: adminPassword,
      role: "ADMIN",
      phone: "01000000000",
      city: "القاهرة",
      address: "المقر الرئيسي",
    },
  });
  console.log("✅ Admin user ready:", admin.email);

  // 2. Create Demo Customer User
  const customerPassword = await bcrypt.hash("customer123", 10);
  const customer = await prisma.user.upsert({
    where: { email: "customer@gmail.com" },
    update: {},
    create: {
      email: "customer@gmail.com",
      name: "أحمد عبد الله",
      password: customerPassword,
      role: "CUSTOMER",
      phone: "01234567890",
      city: "القاهرة",
      address: "المعادي، شارع 9",
    },
  });
  console.log("✅ Customer user ready:", customer.email);

  // 3. Seed Perfumes
  const perfumes = [
    {
      id: "royal-oud",
      name: "Royal Oud Hamza",
      arabicName: "رويال عود - هيبة الملك",
      tagline: "مزيج ملكي من العود الكمبودي النادر والزعفران والعنبر الفاخر",
      category: "oriental",
      categoryLabel: "عطور شرقية",
      price: 850,
      originalPrice: 1100,
      volume: "100 مل مركز",
      rating: 4.9,
      reviewsCount: 142,
      image: "/images/oud-royal.png",
      description: "عطر رويال عود يجسد الفخامة الشرقية بأبهى صورها، تركيبة خاصة تمزج أندر أنواع العود مع لمسات خفيفة من الهيل والجلود الفاخرة لثبات يدوم لأيام.",
      topNotes: "الزعفران الملكي, الهيل الغواتيمالي, البرغموت الإيطالي",
      heartNotes: "العود الكمبودي المعتق, الورد الجوري الدمشقي, خشب الأرز",
      baseNotes: "العنبر الكهرماني, المسك الأبيض الفاخر, الجلود الإيطالية",
      longevity: "ثبات يتعدى 24 ساعة",
      sillage: "فوحان ملكي عابر للمكان",
      isBestseller: true,
      isNew: false,
      stock: 45,
    },
    {
      id: "black-orchid-gold",
      name: "Black Orchid Gold",
      arabicName: "الأوركيد الأسود الذهبي",
      tagline: "سحر الغموض والجاذبية في زجاجة عطرية استثنائية",
      category: "unisex",
      categoryLabel: "للجنسين",
      price: 720,
      originalPrice: 950,
      volume: "100 مل إكستري دو بارفان",
      rating: 5.0,
      reviewsCount: 98,
      image: "/images/signature-blend.png",
      description: "عطر الأناقة والجاذبية، مصمم لعشاق الروائح الفريدة وغير المكررة. يبدأ بعبير الأزهار المظلمة وتوابل ناعمة وينتهي بقاعدة دافئة لا تقاوم.",
      topNotes: "الكمأة السوداء, اليلانغ يلانغ, الكشمش الأسود",
      heartNotes: "الأوركيد الأسود النادر, التوابل الزهرية, اللوتس الأبيض",
      baseNotes: "الشوكولاتة المكسيكية, الباتشولي الإندونيسي, نجيل الهند",
      longevity: "ثبات حتى 20 ساعة",
      sillage: "جذاب ومغناطيسي",
      isBestseller: true,
      isNew: false,
      stock: 30,
    },
    {
      id: "imperial-velvet",
      name: "Imperial Velvet",
      arabicName: "إمبريال فيلفيت النسائي",
      tagline: "أناقة باريسية ساحرة تعكس الأنوثة والنعومة المطلقة",
      category: "women",
      categoryLabel: "عطور نسائية",
      price: 680,
      originalPrice: 850,
      volume: "85 مل مركز",
      rating: 4.8,
      reviewsCount: 116,
      image: "/images/hero-bottle.png",
      description: "عطر نسائي زهري سويت فاخر، يجمع بين رقة بتلات الفاوانيا والياسمين ودفء حبوب التونكا والكشمير، يعطيكِ إحساساً ملكياً لا يُقارن.",
      topNotes: "المندرين الوردي, الفلفل الوردي, الخوخ المخملي",
      heartNotes: "الياسمين الفرنسي, الفاوانيا البيضاء, زهر البرتقال",
      baseNotes: "حبوب التونكا, خشب الكشمير, المسك الحريري",
      longevity: "ثبات 18 ساعة على الملابس",
      sillage: "ناعم، أنثوي وفواح",
      isBestseller: false,
      isNew: true,
      stock: 50,
    },
    {
      id: "legend-noir",
      name: "Hamza Legend Noir",
      arabicName: "ليجند نوار الرجالي",
      tagline: "عطر الرجل الواثق، حضور طاغٍ ورائحة تشد الانتباه من اللحظة الأولى",
      category: "men",
      categoryLabel: "عطور رجالية",
      price: 790,
      originalPrice: 990,
      volume: "100 مل بارفان",
      rating: 4.9,
      reviewsCount: 175,
      image: "/images/hero-bottle.png",
      description: "عطر رجالي قوي وأرستقراطي، يعتمد على نوتات الجلود والتبغ والبرغموت ليعكس شخصية قيادية ذات هيبة لا تتكرر.",
      topNotes: "برغموت كالابريا, الفلفل الأسود, الجريب فروت",
      heartNotes: "أوراق التبغ الشقراء, الخزامى البري, جوزة الطيب",
      baseNotes: "الجلود الفاخرة, خشب الصندل المايسوري, خشب الغاياك",
      longevity: "أكثر من 24 ساعة",
      sillage: "فوحان قوي يدوم طوال اليوم",
      isBestseller: true,
      isNew: false,
      stock: 40,
    },
    {
      id: "white-musk-silk",
      name: "Pure Silk Musk",
      arabicName: "مسك الحرير الصافي",
      tagline: "نقاء ونظافة وانتعاش لا مثيل له مع لمسة بودرية فاخرة",
      category: "unisex",
      categoryLabel: "للجنسين",
      price: 550,
      originalPrice: 700,
      volume: "100 مل مركز",
      rating: 4.9,
      reviewsCount: 89,
      image: "/images/oud-royal.png",
      description: "أيقونة النظافة والانتعاش الفاخر. يجمع بين أنقى أنواع المسك الأبيض الأوروبي مع لمسات باردة من القطن وزهور السوسن والياسمين الأبيض.",
      topNotes: "زنبق الوادي, القطن النقي, الليمون الصقلي",
      heartNotes: "المسك الأبيض البودري, زهور السوسن, الياسمين المائي",
      baseNotes: "خشب الأرز الأبيض, المسك الحريري, العنبر الأبيض",
      longevity: "ثبات 16 ساعة مع فوحان هادئ",
      sillage: "راقي ومحبوب لدى الجميع",
      isBestseller: false,
      isNew: true,
      stock: 60,
    },
    {
      id: "amber-supreme",
      name: "Hamza Amber Supreme",
      arabicName: "عنبر سوبريم النادر",
      tagline: "إبداع عطري من النوتات الشرقية الدافئة مع لمسات الفانيليا والعود",
      category: "niche",
      categoryLabel: "مجموعة النيش الفاخرة",
      price: 980,
      originalPrice: 1300,
      volume: "100 مل إكستري دو بارفان",
      rating: 5.0,
      reviewsCount: 64,
      image: "/images/signature-blend.png",
      description: "إصدار النيش المحدود من حمزه للعطور. تحفة فنية تتألق برائحة العنبر الرمادي واللبان الحوجري العماني مع فانيليا مدغشقر.",
      topNotes: "اللبان العماني, الكزبرة الجبلية, البرتقال المر",
      heartNotes: "العنبر الرمادي الأصلي, شمع العسل الطبيعي, القرفة",
      baseNotes: "فانيليا مدغشقر السوداء, خشب الصندل, البنزوين",
      longevity: "ثبات يتجاوز 36 ساعة",
      sillage: "فوحان استثنائي يترك أثراً في كل مكان",
      isBestseller: false,
      isNew: true,
      stock: 25,
    },
  ];

  for (const p of perfumes) {
    await prisma.perfume.upsert({
      where: { id: p.id },
      update: p,
      create: p,
    });
  }
  console.log(`✅ Seeded ${perfumes.length} perfumes.`);

  // 4. Seed Reviews
  const reviews = [
    {
      customerName: "أحمد عبد الله",
      city: "القاهرة",
      rating: 5,
      ratingText: "5/5",
      comment: "جولدن اليكسير طلع فاجر بمعني الكلمة 😂 جولدن اليكسير محسستش بقيمته لحد ما رشيت 8 رشات ومفيش خمس دقايق والدنيا اتقلبت 180 درجة تانية خالص من الفوحان 🔥",
      perfumePurchased: "جولدن اليكسير - Golden Elixir",
      perfumeEnName: "GOLDEN ELIXIR",
      perfumePrice: "LE 150.00 – LE 1,350.00",
      perfumeImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=400&q=80",
      perfumeId: "royal-oud",
      verified: true,
      isApproved: true,
    },
    {
      customerName: "كريم ممدوح",
      city: "الإسكندرية",
      rating: 5,
      ratingText: "5/5",
      comment: "ليجند نوار رجالي فخم بشكل مرعب! أول ما دخلت الاجتماع 4 من زمايلي سألوني ايه البرفيوم دا.. ثبات 24 ساعة ومابيسبش الهدوم إلا بعد الغسيل بجد عاش يا رجالة 👏",
      perfumePurchased: "ليجند نوار الرجالي",
      perfumeEnName: "LEGEND NOIR",
      perfumePrice: "LE 250.00 – LE 1,100.00",
      perfumeImage: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=400&q=80",
      perfumeId: "legend-noir",
      verified: true,
      isApproved: true,
    },
    {
      customerName: "مي عصام",
      city: "المهندسين",
      rating: 5,
      ratingText: "5/5",
      comment: "إمبريال فيلفيت النسائي ده سحر خالص 😍 كل ما أتحرك الريحة بتملى المكان، ريحة فاكهة وزهور راقية مش بتصدع، والأكياس والبوكس جاي تحفة كأنه هدية ملكية!",
      perfumePurchased: "إمبريال فيلفيت النسائي",
      perfumeEnName: "IMPERIAL VELVET",
      perfumePrice: "LE 180.00 – LE 950.00",
      perfumeImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=400&q=80",
      perfumeId: "imperial-velvet",
      verified: true,
      isApproved: true,
    },
  ];

  for (const r of reviews) {
    await prisma.review.create({
      data: r,
    });
  }
  console.log(`✅ Seeded ${reviews.length} reviews.`);

  // 5. Seed Initial Demo Order
  const demoOrder = await prisma.order.create({
    data: {
      customerName: "أحمد عبد الله",
      customerPhone: "01012345678",
      customerEmail: "ahmed@example.com",
      city: "القاهرة",
      address: "المعادي، شارع النصر، عمارة 14",
      notes: "يرجى الاتصال قبل الوصول بنصف ساعة",
      totalPrice: 1570,
      status: "CONFIRMED",
      paymentMethod: "COD",
      userId: customer.id,
      items: {
        create: [
          {
            perfumeId: "royal-oud",
            perfumeName: "رويال عود - هيبة الملك",
            price: 850,
            quantity: 1,
            volume: "100 مل",
          },
          {
            perfumeId: "black-orchid-gold",
            perfumeName: "الأوركيد الأسود الذهبي",
            price: 720,
            quantity: 1,
            volume: "100 مل",
          },
        ],
      },
    },
  });
  console.log("✅ Seeded demo order:", demoOrder.id);

  console.log("🎉 Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
