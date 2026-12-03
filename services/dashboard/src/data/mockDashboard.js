// Central mock data for the Overview dashboard.
//
// These exports stand in for real API responses. When the backend exposes
// farm, crop, livestock, finance and inventory endpoints, replace the values
// here with data fetched through src/lib/api.js.

export const HEADLINE = 'Net profit up 12% this month'

export const KPIS = [
  {
    id: 'farms',
    label: 'Total farms',
    value: '3',
    sub: '124 ha total area',
    trend: 0,
    trendLabel: 'vs last month',
    icon: 'farms',
  },
  {
    id: 'crops',
    label: 'Active crops',
    value: '8',
    sub: '12 fields in production',
    trend: 2,
    trendLabel: 'vs last month',
    icon: 'crops',
  },
  {
    id: 'livestock',
    label: 'Total livestock',
    value: '245',
    sub: 'head across 3 farms',
    trend: 4.1,
    trendLabel: 'vs last month',
    icon: 'livestock',
  },
  {
    id: 'profit',
    label: 'Net profit',
    value: '$15,500',
    sub: 'this month',
    trend: 12,
    trendLabel: 'vs last month',
    icon: 'finance',
  },
]

// The forecast date follows the device clock so the card always reads as
// "today" instead of a hard-coded sample date.
const TODAY_LABEL = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

export const WEATHER = {
  condition: 'Partly cloudy',
  temp: 24,
  date: TODAY_LABEL,
  wind: '3 m/s',
  humidity: 80,
  rainChance: 20,
  soilMoisture: 68,
  tip: 'Good day to spray — low wind and no rain expected.',
  forecast: [
    { day: 'Tue', type: 'sun', high: 26, low: 17 },
    { day: 'Wed', type: 'cloud', high: 24, low: 16 },
    { day: 'Thu', type: 'rain', high: 22, low: 15 },
    { day: 'Fri', type: 'sun', high: 27, low: 18 },
    { day: 'Sat', type: 'cloud', high: 25, low: 17 },
  ],
}

export const TASKS = [
  { id: 1, title: 'Irrigate North field', type: 'irrigation', due: '06:30', done: false },
  { id: 2, title: 'Spray tomato plot', type: 'spraying', due: '08:00', done: false },
  { id: 3, title: 'Vaccinate goats', type: 'vaccination', due: '10:30', done: true },
  { id: 4, title: 'Harvest maize block B', type: 'harvest', due: '14:00', done: false },
]

export const ALERTS = [
  {
    id: 1,
    level: 'danger',
    title: 'Overdue task: fertilize West field',
    detail: '2 days past due',
  },
  {
    id: 2,
    level: 'warning',
    title: 'Low stock: NPK fertilizer',
    detail: '18 kg left (minimum 50 kg)',
  },
  {
    id: 3,
    level: 'info',
    title: 'Disease risk: humid spell ahead',
    detail: 'Watch the tomato plot for blight',
  },
]

export const FARMS = [
  { id: 1, name: 'Green Valley Farm', area: 52, status: 'Healthy', statusTone: 'good' },
  { id: 2, name: 'Riverside Fields', area: 44, status: 'Needs attention', statusTone: 'warn' },
  { id: 3, name: 'Hilltop Ranch', area: 28, status: 'Healthy', statusTone: 'good' },
]

export const CROPS = [
  { id: 1, name: 'Maize', field: 'Block B', stage: 'Flowering', progress: 65, harvest: '12 Apr' },
  { id: 2, name: 'Tomatoes', field: 'Plot 3', stage: 'Fruiting', progress: 80, harvest: '28 Mar' },
  { id: 3, name: 'Beans', field: 'East field', stage: 'Vegetative', progress: 40, harvest: '05 May' },
  { id: 4, name: 'Rice', field: 'Area 1', stage: 'Ripening', progress: 90, harvest: '20 Mar' },
]

export const LIVESTOCK = {
  total: 245,
  types: [
    { type: 'Cattle', count: 120 },
    { type: 'Goats', count: 65 },
    { type: 'Poultry', count: 60 },
  ],
  healthEvents: [
    { id: 1, title: 'Vaccination completed', detail: 'Goats · 3 days ago', tone: 'good' },
    { id: 2, title: 'Checkup scheduled', detail: 'Cattle · Fri 20 Mar', tone: 'info' },
    { id: 3, title: 'Low feed intake', detail: 'Poultry house 2 · yesterday', tone: 'warn' },
  ],
}

// Finance data is sliced by the period selector (7, 30 or 90 days).
export const FINANCE = {
  '7d': {
    label: 'Last 7 days',
    summary: { revenue: 3200, expenses: 1450, profit: 1750 },
    series: [
      { label: 'Mon', revenue: 380, expenses: 180 },
      { label: 'Tue', revenue: 420, expenses: 210 },
      { label: 'Wed', revenue: 510, expenses: 240 },
      { label: 'Thu', revenue: 470, expenses: 190 },
      { label: 'Fri', revenue: 560, expenses: 260 },
      { label: 'Sat', revenue: 430, expenses: 190 },
      { label: 'Sun', revenue: 430, expenses: 180 },
    ],
    categories: [
      { name: 'Seed', amount: 420, color: '#2f7d32' },
      { name: 'Feed', amount: 610, color: '#7cc576' },
      { name: 'Fuel', amount: 240, color: '#d4a72c' },
      { name: 'Fertilizer', amount: 180, color: '#c46a3a' },
    ],
  },
  '30d': {
    label: 'Last 30 days',
    summary: { revenue: 14800, expenses: 5900, profit: 8900 },
    series: [
      { label: 'W1', revenue: 2100, expenses: 850 },
      { label: 'W2', revenue: 2350, expenses: 920 },
      { label: 'W3', revenue: 2600, expenses: 1050 },
      { label: 'W4', revenue: 2450, expenses: 980 },
      { label: 'W5', revenue: 2750, expenses: 1100 },
      { label: 'W6', revenue: 2550, expenses: 1000 },
    ],
    categories: [
      { name: 'Seed', amount: 1600, color: '#2f7d32' },
      { name: 'Feed', amount: 2100, color: '#7cc576' },
      { name: 'Fuel', amount: 900, color: '#d4a72c' },
      { name: 'Fertilizer', amount: 800, color: '#c46a3a' },
      { name: 'Labour', amount: 500, color: '#5b8def' },
    ],
  },
  '90d': {
    label: 'Last 90 days',
    summary: { revenue: 46500, expenses: 18600, profit: 27900 },
    series: [
      { label: 'Jan', revenue: 14200, expenses: 5800 },
      { label: 'Feb', revenue: 15400, expenses: 6100 },
      { label: 'Mar', revenue: 16900, expenses: 6700 },
    ],
    categories: [
      { name: 'Seed', amount: 5200, color: '#2f7d32' },
      { name: 'Feed', amount: 6400, color: '#7cc576' },
      { name: 'Fuel', amount: 2800, color: '#d4a72c' },
      { name: 'Fertilizer', amount: 2600, color: '#c46a3a' },
      { name: 'Labour', amount: 1600, color: '#5b8def' },
    ],
  },
}

export const PERIODS = [
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' },
]

export const INVENTORY = [
  { id: 1, name: 'NPK Fertilizer', category: 'Fertilizer', current: 18, minimum: 50, unit: 'kg' },
  { id: 2, name: 'Maize Seed', category: 'Seed', current: 6, minimum: 20, unit: 'kg' },
  { id: 3, name: 'Dairy Feed', category: 'Feed', current: 120, minimum: 200, unit: 'kg' },
  { id: 4, name: 'Diesel', category: 'Fuel', current: 45, minimum: 100, unit: 'L' },
]

export const ACTIVITY = [
  { id: 1, icon: 'harvest', text: 'Harvested 1.2 t of maize from Block B', time: '20 min ago' },
  { id: 2, icon: 'finance', text: 'Recorded a $420 tomato sale', time: '1 hr ago' },
  { id: 3, icon: 'livestock', text: 'Vaccinated 65 goats', time: '3 hrs ago' },
  { id: 4, icon: 'inventory', text: 'Restocked 200 kg of dairy feed', time: 'Yesterday' },
  { id: 5, icon: 'crops', text: 'Updated Rice growth stage in Area 1', time: 'Yesterday' },
  { id: 6, icon: 'weather', text: 'Acknowledged a rain alert', time: '2 days ago' },
  { id: 7, icon: 'farms', text: 'Added Hilltop Ranch (28 ha)', time: '3 days ago' },
]
