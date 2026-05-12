export const BUSINESS_TYPES = [
  { value: 'restaurant', label: 'Restaurant / Food' },
  { value: 'cafe', label: 'Café / Coffee Shop' },
  { value: 'salon', label: 'Hair Salon / Beauty' },
  { value: 'barbershop', label: 'Barbershop' },
  { value: 'spa', label: 'Spa / Massage' },
  { value: 'dental', label: 'Dental / Orthodontics' },
  { value: 'medical', label: 'Medical / Clinic' },
  { value: 'auto_repair', label: 'Auto Repair' },
  { value: 'hvac', label: 'HVAC / Heating & Cooling' },
  { value: 'plumbing', label: 'Plumbing' },
  { value: 'cleaning', label: 'Cleaning Service' },
  { value: 'landscaping', label: 'Landscaping / Lawn Care' },
  { value: 'fitness', label: 'Gym / Fitness' },
  { value: 'hotel', label: 'Hotel / Accommodation' },
  { value: 'retail', label: 'Retail / Shop' },
  { value: 'pub_brewery', label: 'Pub / Bar / Brewery' },
  { value: 'other', label: 'Other' },
]

export const BUSINESS_KEYWORDS: Record<string, string[]> = {
  restaurant: [
    'amazing food', 'friendly service', 'cozy atmosphere', 'quick service',
    'fresh ingredients', 'generous portions', 'clean restaurant', 'great value',
    'great drinks', 'perfect ambiance',
  ],
  cafe: [
    'great coffee', 'cozy vibe', 'friendly staff', 'fast service',
    'delicious pastries', 'clean space', 'relaxing atmosphere', 'great selection',
    'fair prices', 'perfect for working',
  ],
  salon: [
    'great haircut', 'color came out perfect', 'listened to what I wanted',
    'professional staff', 'clean salon', 'on time', 'great results',
    'relaxing experience', 'skilled stylist', 'fair pricing',
  ],
  barbershop: [
    'clean fade', 'precise cut', 'great atmosphere', 'friendly barber',
    'fast service', 'fair price', 'consistent results', 'skilled barber',
    'great conversation', 'always on point',
  ],
  spa: [
    'so relaxing', 'skilled therapist', 'peaceful environment', 'professional staff',
    'amazing massage', 'great atmosphere', 'left feeling refreshed', 'friendly team',
    'worth every penny', 'clean and tranquil',
  ],
  dental: [
    'painless experience', 'gentle and caring', 'professional team', 'clean office',
    'on time', 'thorough cleaning', 'explained everything clearly', 'friendly staff',
    'modern equipment', 'made me feel comfortable',
  ],
  medical: [
    'attentive doctor', 'explained everything', 'short wait time', 'friendly staff',
    'clean office', 'thorough examination', 'caring team', 'easy scheduling',
    'professional', 'felt heard',
  ],
  auto_repair: [
    'honest diagnosis', 'fair pricing', 'fast turnaround', 'kept me informed',
    'quality work', 'trustworthy', 'clean shop', 'no upselling',
    'stands by their work', 'true professionals',
  ],
  hvac: [
    'quick response', 'fair pricing', 'fixed it right', 'on time',
    'clean work', 'respectful of my home', 'explained the issue', 'same-day service',
    'knowledgeable', 'professional technician',
  ],
  plumbing: [
    'fast response', 'fixed it right the first time', 'fair pricing',
    'left no mess', 'honest', 'quality parts', 'explained the repair',
    'professional', 'respectful', 'reliable',
  ],
  cleaning: [
    'thorough job', 'reliable team', 'arrived on time', 'fair pricing',
    'trustworthy', 'attention to detail', 'professional', 'flexible scheduling',
    'great communication', 'consistent quality',
  ],
  landscaping: [
    'transformed our yard', 'professional crew', 'on time', 'clean work',
    'fair pricing', 'great communication', 'quality results', 'reliable',
    'attention to detail', 'creative design',
  ],
  fitness: [
    'great coaches', 'clean facility', 'motivating atmosphere', 'variety of classes',
    'welcoming community', 'great equipment', 'results-focused', 'flexible schedule',
    'great value', 'supportive staff',
  ],
  hotel: [
    'spotless rooms', 'friendly front desk', 'great location', 'comfortable beds',
    'delicious breakfast', 'fast check-in', 'helpful concierge', 'quiet rooms',
    'great amenities', 'excellent value',
  ],
  retail: [
    'helpful staff', 'great selection', 'fair prices', 'easy returns',
    'knowledgeable team', 'organized store', 'quality products', 'fast checkout',
    'great deals', 'excellent service',
  ],
  pub_brewery: [
    'great craft beers', 'lively atmosphere', 'cracking live music', 'friendly bartenders',
    'delicious pub food', 'great vibe', 'impressive tap selection', 'perfect pint',
    'fun crowd', 'felt right at home',
  ],
  other: [
    'great service', 'professional team', 'fair pricing', 'friendly staff',
    'would recommend', 'high quality work', 'on time', 'great communication',
    'went above and beyond', 'will definitely return',
  ],
}

export function getKeywords(businessType: string): string[] {
  return BUSINESS_KEYWORDS[businessType] ?? BUSINESS_KEYWORDS.other
}

export function getBusinessLabel(value: string): string {
  return BUSINESS_TYPES.find(t => t.value === value)?.label ?? value
}
