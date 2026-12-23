// Every journey page and journey card is filled from this file.
//
// status: 'open', 'full' or 'new'. It sets the tag and the button everywhere.
// [Square brackets] mark details still to be filled in. They show on the page on purpose.
// Never call the land "it".
// trail: null hides the trail section.
//
// Reserved name, not built yet: "Way of the Yaks", for the other trek, in Uttarey. Its photo is /yak.jpg.

export const statuses = {
  open: { tag: 'Open', button: 'Is this for you? Book a 20-minute call', action: 'call' },
  full: { tag: 'Full', button: 'Join the waitlist', action: 'waitlist' },
  new: { tag: 'New', button: 'Register your interest', action: 'interest' },
};

const whatsapp = 'https://wa.me/6581381356?text=';
export const callLink = (journey) =>
  whatsapp + encodeURIComponent(`Hello. I'm interested in ${journey.name}. Could we book a 20-minute call?`).replaceAll("'", '%27');

// Shared by more than one journey
const welcomeLines = [
  'you want to learn, not only to experience',
  'you’d rather walk, forage or weave alongside people than watch',
  'you see local people as teachers, more than hosts or guides',
  'you’re ready to slow down and make sense of what you’ve learned',
];
const unnamedPeople = [1, 2, 3].map(() => ({ name: '[Name]', role: '[Role in the community]', teaches: '[What they teach]' }));
const supports = [
  { title: 'Next-generation agripreneurs', text: 'who have chosen to stay rather than migrate to cities, and who are working to revitalise ancestral practices and values' },
  { title: 'Village women entrepreneurs', text: 'including the family team who hosts you and takes care of you throughout your stay' },
  { title: 'Traditional organic farming practices', text: 'and the knowledge held within them' },
  { title: 'Leave No Trace trekking practices', text: 'that care for the mountains we move through', trekOnly: true },
  { title: 'Cultural identity and heritage among younger generations', text: 'empowering them with a sense of ownership and responsibility to continue Indigenous visual literacies' },
  { title: 'Multigenerational third space', text: 'where people can just be, and a container for futures to be imagined and co-created' },
];
const travelQuestions = [
  {
    q: 'How do I get to Sikkim?',
    a: [
      'The nearest airport is Bagdogra Airport in West Bengal. From there, the drive to the village takes approximately six hours. We can help coordinate your transfer so you don’t have to arrange the journey on your own.',
      'Before booking your flights, please speak with us. We’ll share recommended arrival and departure times so that your airport transfer and the drive can be planned comfortably.',
    ],
    link: { href: '/about/getting-to-sikkim', text: 'Read our guide to getting to Sikkim' },
  },
  {
    q: 'Do I need a visa or permit?',
    a: ['Depending on your nationality, you may need an Indian visa as well as the relevant permits to enter Sikkim. We will guide you through the process before your trip.'],
    link: { href: '/about/visa-and-permits', text: 'Read about visas and permits' },
  },
];

export const journeys = [
  {
    slug: 'the-flagship',
    name: 'The Flagship',
    status: 'new',
    subtitle: 'Equal parts community immersion and time in the mountains',
    description: 'The Flagship: a small-group field immersion in West Sikkim with community learning, reflection and a 4D3N mountain trek.',
    hero: { src: '/flagship-about-4.jpg', alt: 'Four people sitting on a hillside, sorting freshly foraged leaves', position: '50% 0%' },
    card: {
      note: 'Field immersion & overnight trek',
      photos: [
        { src: '/flagship-about-3.jpg', alt: 'Preparing greens around a table' },
        { src: '/flagship-hero.jpg', alt: 'A person looking across the mountains of West Sikkim' },
        { src: '/flagship-about-1.jpg', alt: 'Carrying firewood into the kitchen' },
        { src: '/flagship-about-2.jpg', alt: 'Cutting bamboo with a knife' },
        { src: '/flagship-about-5.jpg', alt: 'Churning butter by hand in a wooden churn' },
      ],
    },
    facts: {
      days: { village: 7, mountain: 4 },
      group: 'Up to 6 people',
      effort: 'Moderate to challenging',
      price: { sgd: '2,480', usd: '1,910' },
      dates: '[New dates]',
    },
    question: 'How are you changed, when land becomes kin?',
    heart: 'Ease yourself into how life is lived in Yuksom. The days are unhurried, but your hands are busy and your heart is full. There is time and space to notice what is happening around you, and what is happening within you.',
    forYou: [
      'you are curious about the world',
      'you want to do more than sightseeing',
      'you learn by doing, experiencing and reflecting',
      'you want to meet culture as a participant rather than a spectator',
    ],
    honest: 'This is not a technical trek, but the walking is physically demanding. Expect several hours uphill each day, on trails that can be uneven, muddy and slippery after rain.',
    daysNote: 'This is a living itinerary. Activities may shift with weather, community availability, and what’s happening in the village. Sometimes there’s a wedding.',
    chapters: [
      {
        title: 'Settling into Yuksom',
        place: 'village',
        summary: 'Churn butter, forage in the forest, and share meals with the family who hosts you.',
        days: [
          { title: 'Arrival & Welcome', items: ['Arrive at Bagdogra Airport', 'Private transfer to accommodation (arranged for you, paid directly to the driver)', 'Welcome dinner & trip orientation'] },
          { title: 'Welcoming & Honouring Day', items: ['Setting intentions at Kathok Lake', 'Village orientation, historical & cultural storytelling', 'Lunch in the market'] },
          { title: 'Butter, Cheese & Kinship Day', items: ['Meet Phurki (Elan’s cow) at Ejam homestay', 'Churn butter from Phurki’s milk', 'Make cottage cheese', 'Farm-to-table lunch preparation over firewood'] },
          { title: 'Foraging & Enoughness Day', items: ['Foraging hike in the nearby forest with village women', 'Forest-to-plate lunch at a scenic viewpoint'] },
          { title: 'Wildcard / Free & easy day', items: ['Embrace what life brings :-)'] },
        ],
      },
      {
        title: 'Into the mountains',
        place: 'mountain',
        summary: 'A two-day climb through forest, bamboo and rhododendron, a day of rest, then the walk down.',
        days: [
          { title: 'Trek: Ascend Day', items: ['1–2h drive to starting point of the trek', 'Ascend ~40%', 'Trek about 3–4 hours'] },
          { title: 'Trek: Summit Day', items: ['Complete the remaining 60%', 'Summit is at 3,340 m', 'Trek about 5–6 hours'] },
          { title: 'Trek: Rest Day', items: ['Make time+space for yourself', 'Learn firewood gathering (optional)', 'BYOM: bring your own marshmallows', 'Campfire conversations'] },
          { title: 'Trek: Descend Day', items: ['Break camp after breakfast', 'Return to Yuksom'] },
        ],
      },
      {
        title: 'Until we meet again',
        place: 'village',
        summary: 'Rest tired legs in a hot spring, then say pheri bhetum.',
        days: [
          { title: 'Transition & Celebration Day', items: ['Day trip to a hot spring, known to have healing properties', 'Lunch along the way'] },
          { title: 'Not Goodbye', items: ['The equivalent of ‘goodbye’ in Nepali is pheri bhetum: may we meet again.'] },
        ],
      },
    ],
    peopleIntro: 'Meet the community who stood up to a commercial company to protect the land. Learn from the farmers, craftspeople, neighbours, aunties and uncles of Yuksom.',
    people: [
      { name: 'Elan', role: 'Co-founder, raised in Yuksom', teaches: '[What Elan teaches]', photo: '/elan-portrait.jpg', alt: 'Elan hugging an elder beside a sunlit window' },
      { name: 'The Ejam family', role: 'Your hosts in Yuksom', teaches: 'Cooking over firewood, and long conversations in the kitchen. [Names of family members]' },
      { name: '[Names]', role: 'Village women', teaches: 'Foraging in the forest, and cooking what the forest offers' },
    ],
    home: {
      heading: 'Ejam Residency',
      text: [
        'A three-storey home in Yuksom, with the Ejam family living on the second floor. There are private bathrooms, hot showers, laundry and WiFi. Past guests speak much more fondly of conversations in the kitchen, mornings on the lawn and afternoons in the library.',
      ],
      foodHeading: 'Nourish your gut, nourish your soul',
      food: [
        'Breakfast is a grand affair. Buckwheat pancakes one morning, alu puri the next. There is always fresh fruit, hot tea and coffee.',
        'Dinner is omakase. Food you can’t find in restaurants: hand-rolled gnocchi-like dumplings in hot, savoury soup, nettle soup, fiddlehead ferns, edible flowers, and iskus ko munta, the first shoots of the chayote.',
      ],
      photos: [
        { src: '/flagship-accommodation-portrait.jpg', alt: 'Ejam Residency, a white three-storey home with a lawn' },
        { src: '/flagship-accommodation-1.jpg', alt: 'A wood-panelled bedroom at Ejam Residency' },
        { src: '/ejam-food-1.jpg', alt: 'Guests sharing a meal in the garden' },
      ],
    },
    trail: {
      intro: 'A quiet trail, walked slowly. There is space to stop, rest and take in the landscape, rather than treating the trail as something to conquer.',
      facts: [
        { label: 'Highest point', value: '3,340 m' },
        { label: 'Daily walking', value: '3–6 hours on the way up' },
        { label: 'Altitude', value: 'Around 1,300 m of climbing over two days, after several days settling into Yuksom' },
        { label: 'Fitness', value: 'Comfortable walking uphill for several hours. No technical climbing' },
      ],
      chart: { src: '/trek-graph.png', alt: 'Elevation profile for the 6 kilometre one-way trek, climbing from approximately 2,100 metres to 3,340 metres.' },
      photos: [
        { src: '/flagship-trek-8.jpg', alt: 'Walkers on a ridge at first light' },
        { src: '/flagship-trek-5.jpg', alt: 'The group gathered around a campfire' },
        { src: '/flagship-trek-7.jpg', alt: 'Snow-covered mountains above the forest' },
      ],
    },
    words: { quote: 'I think I truly felt at peace at the trek and at Ejam. Thank you so much for the experiences, and may you always have time and space to do what you love.', name: 'Kwan Wei' },
    contribution: {
      prices: [
        { sgd: '2,480', usd: '1,910', label: 'per person · double room' },
        { sgd: '2,680', usd: '2,060', label: 'per person · private room' },
      ],
      intro: 'It is our honour to host you, even if there’s just one of you.',
      deposit: 'A non-refundable 50% deposit secures your place.',
      plan: 'The remaining balance is due one month before the journey begins, by PayNow or Wise transfer. [Any other payment plan]',
      included: [
        'Your stay at Ejam Residency, with private bathroom, hot showers, laundry and WiFi',
        'Breakfast and dinner at Ejam Residency',
        'Village activities: butter and cheese making, foraging, storytelling',
        'The 4-day trek: tents, mattresses, sleeping bags, blankets and hot water bags, with multi-course meals three times a day',
        'Dzos to carry the shared load',
        'Help with your airport transfer, visa and permits',
        '[Confirm this list, including lunches and the hot spring trip]',
      ],
      excluded: ['Airfare', 'Travel insurance', 'Alcohol', 'Personal expenses', 'Airport transfers. We can arrange these for you, and you pay your driver directly'],
    },
    questions: [
      { q: 'Do I need to be an experienced trekker?', a: ['Prior hiking experience will help, but isn’t strictly necessary. We take short breaks and move at a pace the group can sustain. A reasonable level of fitness and stamina is required. Technical climbing skills are not required, but good balance is helpful, especially while descending rocky terrain.'] },
      { q: 'How comfortable is camping?', a: ['Your well-being is very important to us. We provide A-frame tents, four-inch mattresses, down sleeping bags, camping pillows, fleece blankets, hot water bags, a dining tent with tables and chairs, a toilet tent with a commode, and multi-course meals three times a day.'] },
      { q: 'What do I need to carry during the trek?', a: ['You only need to carry a light daypack with your water bottle, snacks, and an extra layer. The dzos carry the rest, which is why we ask you to pack only what you genuinely need.'] },
      { q: 'How does altitude acclimatisation work?', a: ['For first-timers to mountainous areas, getting breathless more quickly than usual when walking uphill or climbing stairs is normal. The few days we spend in Yuksom before the trek should give your body enough time to gradually adjust before we start the trek.'] },
      ...travelQuestions,
    ],
  },
  {
    slug: 'feels-like-home',
    name: 'Feels Like Home',
    status: 'new',
    subtitle: '[Subtitle]',
    description: 'Feels Like Home: a small-group, place-based immersion in Sikkim that asks what makes a place feel like home.',
    hero: { src: '/to-be-free-stay-longer-1.jpg', alt: 'Three guests standing arm in arm with an elder in a garden', position: '50% 25%' },
    card: { note: '[One line about this journey]', photos: [{ src: '/feels-like-home.jpg', alt: 'A garden in the evening, seen from a doorway' }] },
    facts: { days: null, group: '[Group size]', effort: '[Effort]', price: null, dates: '[Dates]' },
    question: 'What makes a place feel like home?',
    heart: 'Our name is inspired by the feeling of home that Sikkim extends to all who come. This journey stays with that feeling, in the company of people who call these hills home. [One sentence on what guests do together]',
    forYou: welcomeLines,
    honest: '[One honest line about what may be hard on this journey]',
    daysNote: '',
    chapters: [1, 2, 3].map((n) => ({ title: `[Chapter ${n} title]`, place: 'village', summary: '[One sentence]', days: [{ title: '[Day title]', items: ['[What happens]'] }] })),
    peopleIntro: 'They are more than hosts or guides. They are the people you learn from.',
    people: unnamedPeople,
    home: { heading: '[Where guests stay]', text: ['[What the home is like]'], foodHeading: 'Food', food: ['[What guests eat, and who cooks]'], photos: [{ src: null, alt: '[Photo of the home]' }, { src: null, alt: '[Photo of a room]' }, { src: null, alt: '[Photo of a meal]' }] },
    trail: null,
    words: { quote: 'Thank you for showing me the real Sikkim, its beauty, its calmness and the warmth of its people. In the course of days, this place has come to feel like home and family to me.', name: 'Kai Xuan', note: '[Confirm which journey]' },
    contribution: {
      prices: [{ label: 'per person' }],
      intro: 'It is our honour to host you, even if there’s just one of you.',
      deposit: '[Deposit]',
      plan: '[Payment plan]',
      included: ['[What is included]'],
      excluded: ['[What is not included]'],
    },
    questions: [{ q: '[A question guests ask about this journey]', a: ['[Answer]'] }, ...travelQuestions],
  },
  {
    slug: 'in-the-care-of-mountains',
    name: 'In the Care of Mountains',
    status: 'new',
    subtitle: 'Village life in Yuksom, and a walk towards Dzongri',
    description: 'In the Care of Mountains: a small-group, place-based immersion in Yuksom, Sikkim, with a walk towards Dzongri.',
    hero: { src: null, alt: '[Photo of people]' },
    card: { note: 'Village life & a walk towards Dzongri', photos: [{ src: null, alt: '[Photo of people]' }] },
    facts: { days: null, group: '[Group size]', effort: '[Effort]', price: null, dates: '[Dates]' },
    question: 'How are you changed by kinship with the mountains?',
    heart: 'In Yuksom, people believe that all beings in nature have spirits, and they ask, “How can nature and I take care of each other?” You begin with that question in the village, and carry the question with you as you walk. [One sentence on what the mountains mean to the community, in their own words]',
    forYou: welcomeLines,
    honest: '[One honest line about the walking, cold or altitude]',
    daysNote: '',
    chapters: [
      { title: 'Listening in the village', place: 'village', summary: '[One sentence]', days: [{ title: '[Day title]', items: ['[What happens]'] }] },
      { title: 'Walking with the mountains', place: 'mountain', summary: '[One sentence]', days: [{ title: '[Day title]', items: ['[What happens]'] }] },
      { title: 'Bringing the mountains home', place: 'village', summary: '[One sentence]', days: [{ title: '[Day title]', items: ['[What happens]'] }] },
    ],
    peopleIntro: 'Yuksom is home to a community whose values have been shaped by the mountains they call home.',
    people: unnamedPeople,
    home: { heading: '[Where guests stay in Yuksom]', text: ['[What the home is like]', '[Where guests sleep on the trail]'], foodHeading: 'Food', food: ['[What guests eat, and who cooks]'], photos: [{ src: null, alt: '[Photo of the home]' }, { src: null, alt: '[Photo of a room]' }, { src: null, alt: '[Photo of a meal]' }] },
    trail: {
      intro: 'The trail carries on from the village. Local people have their own reasons for walking this way.',
      stories: [
        { title: '[Trail story 1]', text: 'You walk the same trail that local people use for [reason].' },
        { title: '[Trail story 2]', text: '[A place along the way, and who tells the story]' },
        { title: '[Trail story 3]', text: '[A place along the way, and who tells the story]' },
      ],
      facts: [
        { label: 'Highest point', value: '[Highest point]' },
        { label: 'Daily walking', value: '[Hours a day]' },
        { label: 'Altitude', value: '[How the body has time to adjust]' },
        { label: 'Fitness', value: '[Fitness needed]' },
      ],
      photos: [],
    },
    words: { quote: '[One guest review]', name: '[Guest name]' },
    contribution: {
      prices: [{ label: 'per person' }],
      intro: 'It is our honour to host you, even if there’s just one of you.',
      deposit: '[Deposit]',
      plan: '[Payment plan]',
      included: ['[What is included]'],
      excluded: ['[What is not included]'],
    },
    questions: [{ q: '[A question guests ask about this journey]', a: ['[Answer]'] }, ...travelQuestions],
  },
];

export const supportsFor = (journey) => supports.filter((item) => journey.trail || !item.trekOnly);

// Prices without a figure show as [brackets]. The USD figures are estimates (1 SGD = 0.77 USD, December 2026), so they stay in brackets until confirmed.
export const sgd = (price) => (price?.sgd ? `SGD ${price.sgd}` : 'SGD [price]');
export const usd = (price) => (price?.usd ? `[USD ${price.usd}]` : 'USD [price]');

const escapeHtml = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
// Marks [brackets] so they are easy to spot on the page
export const mark = (text) => escapeHtml(text).replace(/\[[^\]]+\]/g, '<mark class="to-fill">$&</mark>');
