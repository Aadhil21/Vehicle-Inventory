const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.inquiry.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.vehicle.deleteMany();
  await prisma.user.deleteMany();

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@velox-motors.de',
      passwordHash: adminPassword,
      role: 'ADMIN',
      phone: '+49 30 123456',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create regular user
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.create({
    data: {
      name: 'Max Müller',
      email: 'user@velox-motors.de',
      passwordHash: userPassword,
      role: 'USER',
      phone: '+49 89 654321',
    },
  });
  console.log('✅ User created:', user.email);

  // Electric Hypercars
  const hypercars = [
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Thunderstrike RS',
      year: 2025,
      price: 2450000,
      currency: 'EUR',
      description: 'The Thunderstrike RS redefines electric performance with its quad-motor powertrain delivering 2,012 horsepower. Carbon fiber monocoque chassis, active aerodynamics, and a bespoke interior crafted from sustainable materials make this the pinnacle of electric hypermotoring.',
      specs: JSON.stringify({
        power_hp: 2012,
        torque_nm: 2340,
        zero_to_100: 1.85,
        top_speed_kmh: 412,
        range_km: 610,
        battery_kwh: 120,
        drive_type: 'AWD',
        weight_kg: 1680,
        charging_time_min: 22,
      }),
      images: JSON.stringify(['/images/hypercar-1.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Spectre GT',
      year: 2025,
      price: 1890000,
      currency: 'EUR',
      description: 'Grand touring perfected for the electric age. The Spectre GT combines continent-crushing range with breathtaking performance. Its whisper-quiet cabin, hand-stitched leather, and 22-speaker audio system create an unparalleled luxury experience.',
      specs: JSON.stringify({
        power_hp: 1650,
        torque_nm: 1980,
        zero_to_100: 2.1,
        top_speed_kmh: 385,
        range_km: 740,
        battery_kwh: 135,
        drive_type: 'AWD',
        weight_kg: 1820,
        charging_time_min: 28,
      }),
      images: JSON.stringify(['/images/hypercar-2.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Apex Nero',
      year: 2024,
      price: 3200000,
      currency: 'EUR',
      description: 'Limited to 33 units worldwide. The Apex Nero is a track-focused weapon with Formula E-derived technology. Every surface is optimized for downforce, every gram accounted for. This is not just a car — it is a statement.',
      specs: JSON.stringify({
        power_hp: 2200,
        torque_nm: 2600,
        zero_to_100: 1.72,
        top_speed_kmh: 430,
        range_km: 520,
        battery_kwh: 100,
        drive_type: 'AWD',
        weight_kg: 1520,
        charging_time_min: 18,
      }),
      images: JSON.stringify(['/images/hypercar-3.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Phantom Wave',
      year: 2025,
      price: 1650000,
      currency: 'EUR',
      description: 'Where aerodynamic art meets electric propulsion. The Phantom Wave features an active bodywork system that morphs at speed, reducing drag by 34%. Its flowing lines conceal the most advanced EV powertrain ever created.',
      specs: JSON.stringify({
        power_hp: 1500,
        torque_nm: 1750,
        zero_to_100: 2.3,
        top_speed_kmh: 365,
        range_km: 800,
        battery_kwh: 150,
        drive_type: 'RWD',
        weight_kg: 1750,
        charging_time_min: 30,
      }),
      images: JSON.stringify(['/images/hypercar-4.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Zenith Roadster',
      year: 2025,
      price: 2100000,
      currency: 'EUR',
      description: 'Open-top electric exhilaration. The Zenith Roadster offers the visceral thrill of wind-in-your-hair driving combined with instant electric torque. A retractable hardtop transforms it from GT cruiser to open-air supercar in 12 seconds.',
      specs: JSON.stringify({
        power_hp: 1800,
        torque_nm: 2100,
        zero_to_100: 1.95,
        top_speed_kmh: 390,
        range_km: 580,
        battery_kwh: 110,
        drive_type: 'AWD',
        weight_kg: 1720,
        charging_time_min: 24,
      }),
      images: JSON.stringify(['/images/hypercar-5.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Vortex S',
      year: 2024,
      price: 1450000,
      currency: 'EUR',
      description: 'The entry point to the Velox hypercar range — though "entry" hardly describes a 1,400 HP electric missile. The Vortex S brings hypercar performance to a (relatively) accessible price point without compromising on the Velox DNA.',
      specs: JSON.stringify({
        power_hp: 1400,
        torque_nm: 1600,
        zero_to_100: 2.4,
        top_speed_kmh: 350,
        range_km: 680,
        battery_kwh: 105,
        drive_type: 'AWD',
        weight_kg: 1690,
        charging_time_min: 25,
      }),
      images: JSON.stringify(['/images/hypercar-6.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Eclipse LM',
      year: 2025,
      price: 4500000,
      currency: 'EUR',
      description: 'Le Mans-inspired. Street-legal. Only 12 will ever be made. The Eclipse LM channels decades of endurance racing heritage into a road car that can lap the Nürburgring under 6 minutes. A rolling piece of motorsport history.',
      specs: JSON.stringify({
        power_hp: 2400,
        torque_nm: 2800,
        zero_to_100: 1.65,
        top_speed_kmh: 440,
        range_km: 480,
        battery_kwh: 95,
        drive_type: 'AWD',
        weight_kg: 1450,
        charging_time_min: 15,
      }),
      images: JSON.stringify(['/images/hypercar-7.jpg']),
      status: 'SOLD',
      featured: false,
    },
    {
      type: 'electric-hypercar',
      make: 'Velox',
      model: 'Aurora Concept',
      year: 2026,
      price: 2800000,
      currency: 'EUR',
      description: 'A glimpse into 2030. The Aurora Concept features solid-state battery technology, holographic HUD, and AI-assisted driving modes. Currently available for pre-order with a fully refundable deposit.',
      specs: JSON.stringify({
        power_hp: 2000,
        torque_nm: 2200,
        zero_to_100: 1.8,
        top_speed_kmh: 420,
        range_km: 950,
        battery_kwh: 160,
        drive_type: 'AWD',
        weight_kg: 1550,
        charging_time_min: 10,
      }),
      images: JSON.stringify(['/images/hypercar-8.jpg']),
      status: 'COMING_SOON',
      featured: false,
    },
  ];

  // Vintage Motorcycles
  const motorcycles = [
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'CB750 Heritage',
      year: 1972,
      price: 45000,
      currency: 'EUR',
      description: 'A meticulously restored inline-four that started the superbike revolution. This CB750 Heritage has been rebuilt from the frame up with NOS parts and period-correct finishes. Numbers-matching engine, original candy gold paint.',
      specs: JSON.stringify({
        engine_cc: 736,
        engine_type: 'Inline-4',
        power_hp: 67,
        torque_nm: 58,
        top_speed_kmh: 200,
        weight_kg: 218,
        fuel_system: 'Carburetor',
        frame_type: 'Steel cradle',
        condition: 'Fully restored',
      }),
      images: JSON.stringify(['/images/moto-1.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Bonneville T120R',
      year: 1968,
      price: 38000,
      currency: 'EUR',
      description: 'The definitive British twin. This Bonneville T120R has been sympathetically restored, preserving its patina while ensuring mechanical excellence. Dunstall exhaust, Smiths instruments, and that unmistakable parallel-twin burble.',
      specs: JSON.stringify({
        engine_cc: 649,
        engine_type: 'Parallel Twin',
        power_hp: 46,
        torque_nm: 52,
        top_speed_kmh: 175,
        weight_kg: 182,
        fuel_system: 'Carburetor',
        frame_type: 'Steel duplex cradle',
        condition: 'Sympathetic restoration',
      }),
      images: JSON.stringify(['/images/moto-2.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'R90S Daytona',
      year: 1975,
      price: 52000,
      currency: 'EUR',
      description: 'The original sport-touring boxer. This R90S in Daytona Orange is a concours-level restoration with under 200 km since rebuild. The dual front disc brakes and bikini fairing were revolutionary for its era.',
      specs: JSON.stringify({
        engine_cc: 898,
        engine_type: 'Boxer Twin',
        power_hp: 67,
        torque_nm: 73,
        top_speed_kmh: 195,
        weight_kg: 215,
        fuel_system: 'Carburetor',
        frame_type: 'Steel tube',
        condition: 'Concours restoration',
      }),
      images: JSON.stringify(['/images/moto-3.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Z1 900 Super Four',
      year: 1973,
      price: 42000,
      currency: 'EUR',
      description: 'The motorcycle that dethroned the CB750. This Z1 Super Four is a matching-numbers example with a complete mechanical overhaul. The iconic candytone brown-and-orange paint has been faithfully reproduced.',
      specs: JSON.stringify({
        engine_cc: 903,
        engine_type: 'Inline-4',
        power_hp: 82,
        torque_nm: 73,
        top_speed_kmh: 210,
        weight_kg: 230,
        fuel_system: 'Carburetor',
        frame_type: 'Steel double cradle',
        condition: 'Matching-numbers restoration',
      }),
      images: JSON.stringify(['/images/moto-4.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Norton Commando 850',
      year: 1974,
      price: 35000,
      currency: 'EUR',
      description: 'The Isolastic-framed Commando with its distinctive exhaust note is one of the most sought-after British bikes. This 850cc Mk2A has been professionally rebuilt with electronic ignition while maintaining its classic character.',
      specs: JSON.stringify({
        engine_cc: 828,
        engine_type: 'Parallel Twin',
        power_hp: 60,
        torque_nm: 66,
        top_speed_kmh: 185,
        weight_kg: 195,
        fuel_system: 'Carburetor',
        frame_type: 'Isolastic steel',
        condition: 'Professional rebuild',
      }),
      images: JSON.stringify(['/images/moto-5.jpg']),
      status: 'AVAILABLE',
      featured: true,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Ducati 750SS',
      year: 1974,
      price: 125000,
      currency: 'EUR',
      description: 'The green-frame round-case 750SS — the most iconic Ducati ever built. Desmo valve train, bevel-drive, and that glorious L-twin soundtrack. A true investment-grade motorcycle for the discerning collector.',
      specs: JSON.stringify({
        engine_cc: 748,
        engine_type: 'L-Twin',
        power_hp: 75,
        torque_nm: 65,
        top_speed_kmh: 220,
        weight_kg: 188,
        fuel_system: 'Carburetor',
        frame_type: 'Steel trellis',
        condition: 'Museum-grade restoration',
      }),
      images: JSON.stringify(['/images/moto-6.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Moto Guzzi V7 Sport',
      year: 1971,
      price: 58000,
      currency: 'EUR',
      description: 'The lightweight transverse V-twin sport bike that put Moto Guzzi on the performance map. With its low-slung frame designed by Lino Tonti and shaft drive, the V7 Sport was decades ahead of its time.',
      specs: JSON.stringify({
        engine_cc: 748,
        engine_type: 'Transverse V-Twin',
        power_hp: 52,
        torque_nm: 55,
        top_speed_kmh: 190,
        weight_kg: 195,
        fuel_system: 'Carburetor',
        frame_type: 'Tonti steel frame',
        condition: 'Expert restoration',
      }),
      images: JSON.stringify(['/images/moto-7.jpg']),
      status: 'SOLD',
      featured: false,
    },
    {
      type: 'vintage-motorcycle',
      make: 'Tensho',
      model: 'Laverda 750 SFC',
      year: 1973,
      price: 95000,
      currency: 'EUR',
      description: 'The endurance racing homologation special from Breganze. This 750 SFC in its iconic orange livery is one of approximately 549 ever produced. Race-spec engine, drum rear brake, and clip-on handlebars.',
      specs: JSON.stringify({
        engine_cc: 744,
        engine_type: 'Parallel Twin',
        power_hp: 70,
        torque_nm: 62,
        top_speed_kmh: 210,
        weight_kg: 198,
        fuel_system: 'Carburetor',
        frame_type: 'Steel double cradle',
        condition: 'Race-spec restoration',
      }),
      images: JSON.stringify(['/images/moto-8.jpg']),
      status: 'AVAILABLE',
      featured: false,
    },
  ];

  // Insert all vehicles
  for (const car of hypercars) {
    await prisma.vehicle.create({ data: car });
  }
  console.log(`✅ ${hypercars.length} electric hypercars created`);

  for (const moto of motorcycles) {
    await prisma.vehicle.create({ data: moto });
  }
  console.log(`✅ ${motorcycles.length} vintage motorcycles created`);

  // Create some sample inquiries
  const vehicles = await prisma.vehicle.findMany({ take: 2 });
  if (vehicles.length >= 2) {
    await prisma.inquiry.create({
      data: {
        userId: user.id,
        vehicleId: vehicles[0].id,
        message: 'I am very interested in this vehicle. Could you arrange a private viewing at your Munich showroom next week?',
        status: 'NEW',
      },
    });
    await prisma.inquiry.create({
      data: {
        userId: user.id,
        vehicleId: vehicles[1].id,
        message: 'What financing options are available for this model? Also interested in extended warranty packages.',
        status: 'READ',
        adminNotes: 'Customer has strong purchase intent. Prepare finance package.',
      },
    });
    console.log('✅ Sample inquiries created');
  }

  // Create some sample favorites
  if (vehicles.length >= 2) {
    await prisma.favorite.create({
      data: { userId: user.id, vehicleId: vehicles[0].id },
    });
    await prisma.favorite.create({
      data: { userId: user.id, vehicleId: vehicles[1].id },
    });
    console.log('✅ Sample favorites created');
  }

  console.log('🎉 Seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
