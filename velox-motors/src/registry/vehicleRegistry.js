export const vehicleRegistry = {
  'electric-hypercar': {
    label: 'Electric Hypercar',
    icon: '⚡',
    accentColor: 'var(--color-accent-hypercar)',
    gradientFrom: '#00f0ff',
    gradientTo: '#6366f1',
    heroTagline: 'The Future of Speed',
    heroDescription: 'Zero emissions. Maximum velocity. Our electric hypercars redefine what performance means in the 21st century.',
    specGroups: [
      {
        label: 'Performance',
        specs: [
          { key: 'power_hp', label: 'Power', unit: 'HP', icon: '⚡' },
          { key: 'torque_nm', label: 'Torque', unit: 'Nm', icon: '🔧' },
          { key: 'zero_to_100', label: '0-100 km/h', unit: 's', icon: '🏁' },
          { key: 'top_speed_kmh', label: 'Top Speed', unit: 'km/h', icon: '💨' },
        ],
      },
      {
        label: 'Battery & Range',
        specs: [
          { key: 'battery_kwh', label: 'Battery', unit: 'kWh', icon: '🔋' },
          { key: 'range_km', label: 'Range', unit: 'km', icon: '📏' },
          { key: 'charging_time_min', label: 'Fast Charge', unit: 'min', icon: '⏱️' },
        ],
      },
      {
        label: 'Chassis',
        specs: [
          { key: 'drive_type', label: 'Drivetrain', unit: '', icon: '🛞' },
          { key: 'weight_kg', label: 'Weight', unit: 'kg', icon: '⚖️' },
        ],
      },
    ],
    filters: [
      { key: 'price', label: 'Price', type: 'range', min: 0, max: 5000000, step: 100000 },
      { key: 'power_hp', label: 'Power (HP)', type: 'range', min: 0, max: 3000, step: 100, specKey: true },
      { key: 'range_km', label: 'Range (km)', type: 'range', min: 0, max: 1000, step: 50, specKey: true },
      { key: 'drive_type', label: 'Drivetrain', type: 'select', options: ['AWD', 'RWD'], specKey: true },
      { key: 'year', label: 'Year', type: 'range', min: 2020, max: 2027, step: 1 },
    ],
    formFields: [
      { key: 'power_hp', label: 'Power (HP)', type: 'number', required: true },
      { key: 'torque_nm', label: 'Torque (Nm)', type: 'number', required: true },
      { key: 'zero_to_100', label: '0-100 km/h (seconds)', type: 'number', step: '0.01', required: true },
      { key: 'top_speed_kmh', label: 'Top Speed (km/h)', type: 'number', required: true },
      { key: 'range_km', label: 'Range (km)', type: 'number', required: true },
      { key: 'battery_kwh', label: 'Battery (kWh)', type: 'number', required: true },
      { key: 'charging_time_min', label: 'Fast Charge (min)', type: 'number', required: true },
      { key: 'drive_type', label: 'Drivetrain', type: 'select', options: ['AWD', 'RWD'], required: true },
      { key: 'weight_kg', label: 'Weight (kg)', type: 'number', required: true },
    ],
  },
  'vintage-motorcycle': {
    label: 'Vintage Motorcycle',
    icon: '🏍️',
    accentColor: 'var(--color-accent-motorcycle)',
    gradientFrom: '#f0a500',
    gradientTo: '#ef4444',
    heroTagline: 'Timeless Machines',
    heroDescription: 'Hand-restored classics from the golden age of motorcycling. Every machine tells a story.',
    specGroups: [
      {
        label: 'Engine',
        specs: [
          { key: 'engine_cc', label: 'Displacement', unit: 'cc', icon: '🔧' },
          { key: 'engine_type', label: 'Engine Type', unit: '', icon: '⚙️' },
          { key: 'power_hp', label: 'Power', unit: 'HP', icon: '⚡' },
          { key: 'torque_nm', label: 'Torque', unit: 'Nm', icon: '🔩' },
        ],
      },
      {
        label: 'Performance',
        specs: [
          { key: 'top_speed_kmh', label: 'Top Speed', unit: 'km/h', icon: '💨' },
          { key: 'fuel_system', label: 'Fuel System', unit: '', icon: '⛽' },
        ],
      },
      {
        label: 'Details',
        specs: [
          { key: 'weight_kg', label: 'Weight', unit: 'kg', icon: '⚖️' },
          { key: 'frame_type', label: 'Frame', unit: '', icon: '🏗️' },
          { key: 'condition', label: 'Condition', unit: '', icon: '✨' },
        ],
      },
    ],
    filters: [
      { key: 'price', label: 'Price', type: 'range', min: 0, max: 200000, step: 5000 },
      { key: 'engine_cc', label: 'Displacement (cc)', type: 'range', min: 0, max: 1200, step: 50, specKey: true },
      { key: 'engine_type', label: 'Engine Type', type: 'select', options: ['Inline-4', 'Parallel Twin', 'Boxer Twin', 'L-Twin', 'Transverse V-Twin'], specKey: true },
      { key: 'year', label: 'Year', type: 'range', min: 1950, max: 1985, step: 1 },
    ],
    formFields: [
      { key: 'engine_cc', label: 'Displacement (cc)', type: 'number', required: true },
      { key: 'engine_type', label: 'Engine Type', type: 'select', options: ['Inline-4', 'Parallel Twin', 'Boxer Twin', 'L-Twin', 'Transverse V-Twin', 'Single'], required: true },
      { key: 'power_hp', label: 'Power (HP)', type: 'number', required: true },
      { key: 'torque_nm', label: 'Torque (Nm)', type: 'number', required: true },
      { key: 'top_speed_kmh', label: 'Top Speed (km/h)', type: 'number', required: true },
      { key: 'weight_kg', label: 'Weight (kg)', type: 'number', required: true },
      { key: 'fuel_system', label: 'Fuel System', type: 'text', required: true },
      { key: 'frame_type', label: 'Frame Type', type: 'text', required: true },
      { key: 'condition', label: 'Condition', type: 'text', required: true },
    ],
  },
};

export function getVehicleType(type) {
  return vehicleRegistry[type] || null;
}

export function getAllVehicleTypes() {
  return Object.entries(vehicleRegistry).map(([key, config]) => ({
    key,
    ...config,
  }));
}

export function getVehicleTypeKeys() {
  return Object.keys(vehicleRegistry);
}
