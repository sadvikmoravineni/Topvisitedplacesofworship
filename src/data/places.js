import tirumalaImage from '../assets/places/tirumala.jpg'
import goldenTempleImage from '../assets/places/golden-temple.jpg'
import kashiImage from '../assets/places/kashi-vishwanath.jpg'
import ajmerImage from '../assets/places/ajmer-sharif.jpg'
import vaishnoDeviImage from '../assets/places/vaishno-devi.jpg'
import bomJesusImage from '../assets/places/bom-jesus.jpg'
import meenakshiImage from '../assets/places/meenakshi.jpg'

export const worshipPlaces = [
  {
    id: 'tirumala',
    name: 'Tirumala Venkateswara Temple',
    location: 'Tirupati, Andhra Pradesh',
    faith: 'Hindu',
    annualVisitors: '25M+',
    vibe: 'Dawn darshan and hilltop grandeur',
    timing: 'Peak season: Sep to Feb',
    image: tirumalaImage,
    description:
      "One of the busiest pilgrimage centers in the world, known for its grand rituals, long queues of devotion, and a deeply organized visitor experience.",
    significance:
      'The temple is one of India’s most visited sacred destinations and is deeply woven into the devotional life of millions of pilgrims.',
    highlights: [
      'Hilltop temple journey with a strong sense of arrival',
      'Highly organized darshan system with nonstop pilgrim energy',
      'Major draw for devotees, architecture lovers, and spiritual travelers',
    ],
    travelNotes: [
      'Reach via Tirupati, then continue uphill by road transport.',
      'Early morning and weekday visits can feel calmer than festival rush periods.',
      'Comfortable footwear and hydration help for longer pilgrim movement zones.',
    ],
  },
  {
    id: 'vaishno-devi',
    name: 'Mata Vaishno Devi Bhawan',
    location: 'Katra, Jammu & Kashmir',
    faith: 'Hindu',
    annualVisitors: '8M+',
    vibe: 'Mountain ascent with night-lit devotion',
    timing: 'Best months: Mar to Oct',
    image: vaishnoDeviImage,
    description:
      'A powerful pilgrimage route in the Trikuta hills where the journey itself becomes part of the spiritual experience.',
    significance:
      'The trek to the shrine is central to the experience, making it one of India’s most memorable combinations of movement, faith, and landscape.',
    highlights: [
      'Pilgrimage path filled with devotion through the hills',
      'Strong emotional connection for returning devotees',
      'Night views and elevated terrain give the journey a dramatic feel',
    ],
    travelNotes: [
      'Most visitors begin from Katra and follow the established route uphill.',
      'Layered clothing can help because temperatures shift with elevation.',
      'Plan around crowd surges during holidays and major festive windows.',
    ],
  },
  {
    id: 'golden-temple',
    name: 'Sri Harmandir Sahib',
    location: 'Amritsar, Punjab',
    faith: 'Sikh',
    annualVisitors: '10M+',
    vibe: 'Sacred lake, gold reflections, open langar',
    timing: 'Best months: Oct to Mar',
    image: goldenTempleImage,
    description:
      'The Golden Temple blends spiritual calm with extraordinary hospitality, drawing visitors from across India and the world.',
    significance:
      'It stands as one of the most recognizable and welcoming sacred spaces in India, celebrated for seva, reflection, and shared meals.',
    highlights: [
      'Golden sanctum reflected beautifully in the surrounding sarovar',
      'Langar experience embodies community and service at immense scale',
      'Visits feel equally meaningful for devotees and first-time travelers',
    ],
    travelNotes: [
      'Morning and evening light create especially striking views around the complex.',
      'Dress respectfully and follow head-covering customs on entry.',
      'Allow time beyond the central shrine to experience the atmosphere fully.',
    ],
  },
  {
    id: 'kashi',
    name: 'Kashi Vishwanath Temple',
    location: 'Varanasi, Uttar Pradesh',
    faith: 'Hindu',
    annualVisitors: '12M+',
    vibe: 'Ancient ghats and timeless Shiva worship',
    timing: 'Peak season: Nov to Mar',
    image: kashiImage,
    description:
      'Set in one of the oldest living cities in the world, Kashi Vishwanath is central to the spiritual rhythm of Varanasi.',
    significance:
      'Its location within Varanasi gives the shrine a powerful connection to ritual life, the Ganga, and centuries of sacred memory.',
    highlights: [
      'Deeply tied to the identity and spiritual cadence of Varanasi',
      'Pairs naturally with ghat visits and riverfront rituals',
      'A major anchor for Shiva devotion in North India',
    ],
    travelNotes: [
      'Lanes around the temple can be dense, so keep arrival time flexible.',
      'Combining the temple with sunrise or evening ghat experiences works well.',
      'Cooler months are usually more comfortable for longer city exploration.',
    ],
  },
  {
    id: 'ajmer',
    name: 'Ajmer Sharif Dargah',
    location: 'Ajmer, Rajasthan',
    faith: 'Muslim',
    annualVisitors: '6M+',
    vibe: 'Qawwali, prayer, and historic Sufi heritage',
    timing: 'Best months: Oct to Mar',
    image: ajmerImage,
    description:
      'The shrine of Khwaja Moinuddin Chishti remains one of India’s most beloved destinations for prayer, gratitude, and interfaith reverence.',
    significance:
      'Ajmer Sharif is known for its Sufi legacy and for welcoming people across backgrounds who arrive with prayers and offerings.',
    highlights: [
      'Strong atmosphere of devotion and cultural convergence',
      'Sufi traditions give the shrine a distinctive spiritual identity',
      'A widely respected destination beyond one faith community alone',
    ],
    travelNotes: [
      'The area gets especially crowded during major observances and Urs.',
      'Modest dress and mindful movement suit the devotional environment.',
      'Keep some extra time for navigating the approach lanes and market activity.',
    ],
  },
  {
    id: 'meenakshi',
    name: 'Meenakshi Amman Temple',
    location: 'Madurai, Tamil Nadu',
    faith: 'Hindu',
    annualVisitors: '9M+',
    vibe: 'Dravidian towers alive with color',
    timing: 'Best months: Oct to Mar',
    image: meenakshiImage,
    description:
      'Known for its towering gopurams and festival energy, this temple is one of South India’s most iconic sacred landmarks.',
    significance:
      'Its monumental architecture and deeply rooted ritual life make it one of the defining temple experiences in southern India.',
    highlights: [
      'Vivid gopurams create one of the most iconic temple silhouettes in India',
      'Madurai’s temple-town atmosphere strengthens the sense of immersion',
      'A rich blend of architecture, devotion, and cultural continuity',
    ],
    travelNotes: [
      'Spend time viewing the outer towers before entering the complex.',
      'Evening visits can feel especially atmospheric as lights and crowds build.',
      'Warm weather means lighter clothing and hydration help year-round.',
    ],
  },
  {
    id: 'bom-jesus',
    name: 'Basilica of Bom Jesus',
    location: 'Old Goa, Goa',
    faith: 'Christian',
    annualVisitors: '2M+',
    vibe: 'Baroque calm and heritage pilgrimage',
    timing: 'Best months: Nov to Feb',
    image: bomJesusImage,
    description:
      'A UNESCO-recognized church landmark that combines architecture, history, and Christian devotion in the heart of Old Goa.',
    significance:
      'The basilica stands out for its heritage importance and calm, contemplative presence within Goa’s historic religious landscape.',
    highlights: [
      'Historic church setting with strong architectural character',
      'A quieter devotional texture than the larger pilgrimage crowd scenes',
      'Works well as part of a heritage-focused spiritual journey through Goa',
    ],
    travelNotes: [
      'Pair the visit with nearby Old Goa churches for a fuller experience.',
      'Mornings usually offer a gentler pace for architecture and reflection.',
      'The cooler season is especially pleasant for walking the surrounding area.',
    ],
  },
]

export const faithFilters = ['All', 'Hindu', 'Sikh', 'Muslim', 'Christian']

export const routeMoments = [
  {
    title: 'North Circuit',
    text: 'Pair Vaishno Devi, Amritsar, and Varanasi for a journey shaped by mountains, seva, and sacred river traditions.',
  },
  {
    title: 'Royal West',
    text: 'Ajmer Sharif and Bom Jesus create a route that blends Sufi heritage, colonial architecture, and cultural depth.',
  },
  {
    title: 'Southern Icons',
    text: 'Travel from Tirumala to Madurai for temple towns filled with rituals, sculpture, and festival-scale devotion.',
  },
]

export function getPlaceById(id) {
  return worshipPlaces.find((place) => place.id === id)
}
