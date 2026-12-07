export const DESTINATIONS = [
  // BIHAR DESTINATIONS
  {
    id: "bodh-gaya",
    name: "Bodh Gaya",
    state: "Bihar",
    country: "India",
    tagline: "Land of Awakening & Mahabodhi Temple",
    shortDesc: "The sacred site where Gautama Buddha attained enlightenment under the Bodhi Tree.",
    fullDetails:
      "Bodh Gaya is one of the holiest Buddhist pilgrimage centers in the world. Highlights include the UNESCO World Heritage Mahabodhi Temple, the sacred Vajrasana diamond throne, the 80-foot Great Buddha Statue, Muchalinda Lake, and tranquil monasteries representing Japan, Tibet, Thailand, and Bhutan.",
    bestTime: "October to March",
    highlights: ["Mahabodhi Temple", "80-ft Great Buddha Statue", "Sujata Garh", "Royal Bhutan Monastery"],
    defaultBg: "/images/bodhgaya.jpg",
    secondaryBg: "/images/bodhgaya 2.jpg",
    packages: [
      { title: "2D / 1N Bodh Gaya Spiritual Darshan", price: "₹4,499", includes: "Hotel Stay, E-Rickshaw Monastery Tour, Local Guide" },
      { title: "4D / 3N Buddhist Circuit (Bodh Gaya - Rajgir - Nalanda)", price: "₹11,999", includes: "AC Cab, 3-Star Stay, Breakfast & All Darshan" }
    ]
  },
  {
    id: "gaya-ji",
    name: "Gaya Ji & Vishnupad",
    state: "Bihar",
    country: "India",
    tagline: "Sacred Pind Daan & Vishnupad Mandir",
    shortDesc: "Historic Falgu River ghats, Vishnupad Temple, and Mangla Gauri Shaktipeeth.",
    fullDetails:
      "Gaya Ji holds profound Vedic significance on the banks of the Falgu River. Pilgrims from across the globe visit Vishnupad Temple—housing Lord Vishnu's sacred footprint—along with Mangla Gauri Shaktipeeth, Pretshila Hill, Ramshila, and the Dungeshwari Caves.",
    bestTime: "September to March",
    highlights: ["Vishnupad Temple", "Mangla Gauri Shaktipeeth", "Falgu River & Gayaji Dam", "Dungeshwari Caves"],
    defaultBg: "/images/vishnupad.png",
    packages: [
      { title: "1D / 1N Gaya Ji Pind Daan & Temple Tour", price: "₹3,499", includes: "Hotel, Ritual Coordination, Private Local Cab" },
      { title: "2D / 1N Gaya Ji & Bodh Gaya Sangam Yatra", price: "₹5,799", includes: " Cab, Stay, Breakfast & Guided Temple Visits" }
    ]
  },
  {
    id: "rajgir-nalanda",
    name: "Rajgir & Nalanda",
    state: "Bihar",
    country: "India",
    tagline: "Vishwa Shanti Stupa & Ancient Seat of Learning",
    shortDesc: "Gridhakuta Vulture Peak, hot springs of Brahmakund, and Nalanda University ruins.",
    fullDetails:
      "Surrounded by five rocky hills, Rajgir was the first capital of Magadha and a cherished retreat of both Lord Buddha and Lord Mahavira. Ride the ropeway to the gleaming white Vishwa Shanti Stupa, bathe in the sacred Brahmakund hot springs, and walk through the 5th-century UNESCO ruins of Nalanda Mahavihara.",
    bestTime: "October to March",
    highlights: ["Vishwa Shanti Stupa Ropeway", "Nalanda UNESCO Ruins", "Gridhakuta Hill", "Brahmakund Hot Springs"],
    defaultBg: "/images/rajgir.png",
    packages: [
      { title: "2D / 1N Rajgir Hills & Nalanda Heritage", price: "₹4,999", includes: "Hotel, Ropeway Tickets, Guided Ruins Tour" },
      { title: "3D / 2N Rajgir - Pawapuri - Nalanda Spiritual Trail", price: "₹8,499", includes: "Cab , Hotels, Breakfast & Transfers" }
    ]
  },
  {
    id: "vaishali-kesaria",
    name: "Vaishali & Kesaria",
    state: "Bihar",
    country: "India",
    tagline: "Birthplace of Lord Mahavira & World's Tallest Stupa",
    shortDesc: "Ashoka Pillar, Relic Stupa, and the towering Kesaria Buddhist Stupa.",
    fullDetails:
      "Vaishali is sacred to both Jainism and Buddhism—birthplace of Lord Mahavira and site of Buddha's last sermon. Nearby stands the monumental Kesaria Stupa, towering over 104 feet as one of the tallest excavated Buddhist stupas in the world.",
    bestTime: "October to February",
    highlights: ["Ashoka Pillar & Relic Stupa", "Kundalpur Jain Temple", "Kesaria Stupa", "Abhishek Pushkarini"],
    defaultBg: "/images/kesariya-stupa.jpg",
    packages: [
      { title: "1D / 1N Vaishali & Kesaria Heritage Excursion", price: "₹3,799", includes: " Guide & Entry Assistance" }
    ]
  },

  // UTTAR PRADESH DESTINATIONS
  {
    id: "varanasi",
    name: "Varanasi (Kashi)",
    state: "Uttar Pradesh",
    country: "India",
    tagline: "The Eternal City of Shiva & Ganga Aarti",
    shortDesc: "Ancient ghats, Kashi Vishwanath Corridor, and soulful evening Ganga Aarti.",
    fullDetails:
      "Varanasi is among the oldest continuously inhabited cities on Earth. Experience sunrise boat rides from Assi Ghat to Dashashwamedh Ghat, seek blessings at Shri Kashi Vishwanath Temple, and visit Sarnath where Gautama Buddha delivered his first sermon.",
    bestTime: "October to March",
    highlights: ["Shri Kashi Vishwanath Dham", "Dashashwamedh Ganga Aarti", "Subah-e-Banaras Boat Ride", "Sarnath Dhamek Stupa"],
    defaultBg: "/images/varansai.png",
    packages: [
      { title: "2D / 1N Kashi Vishwanath & Ganga Aarti", price: "₹5,299", includes: "Near-Ghat Stay, Morning Boat Ride, Darshan Assistance" },
      { title: "3D / 2N Kashi - Sarnath - Vindhyachal", price: "₹9,499", includes: " Cab, Hotel, Breakfast & All Transfers" }
    ]
  },
  {
    id: "ayodhya",
    name: "Ayodhya",
    state: "Uttar Pradesh",
    country: "India",
    tagline: "Sacred Birthplace of Shri Ram",
    shortDesc: "Shri Ram Janmabhoomi Mandir, Hanuman Garhi, and serene Saryu Ghat.",
    fullDetails:
      "Located on the banks of the holy Saryu River, Ayodhya radiates devotion with the grand Shri Ram Janmabhoomi Temple, Kanak Bhawan, Hanuman Garhi, Nageshwarnath Temple, and evening Saryu Aarti illuminating Ram Ki Paidi.",
    bestTime: "October to March",
    highlights: ["Shri Ram Janmabhoomi Mandir", "Hanuman Garhi", "Kanak Bhawan", "Saryu Ghat & Ram Ki Paidi"],
    defaultBg: "/images/ram mandir.png",
    packages: [
      { title: "2D / 1N Ayodhya Dham Yatra", price: "₹4,999", includes: "Near-Temple Stay, Saryu Aarti, Local E-Cab" },
      { title: "4D / 3N Ayodhya - Prayagraj - Kashi Triangle", price: "₹13,499", includes: "  Cab, Hotels, Breakfast" }
    ]
  },
  {
    id: "prayagraj",
    name: "Prayagraj",
    state: "Uttar Pradesh",
    country: "India",
    tagline: "Triveni Sangam — Confluence of Sacred Rivers",
    shortDesc: "Holy confluence of Ganga, Yamuna, and Saraswati, Bade Hanuman Ji, and Akshayavat.",
    fullDetails:
      "Prayagraj is revered as Tirtharaj, the king of pilgrimage sites. Take a sacred boat ride to the Triveni Sangam where the emerald Yamuna meets the golden Ganga, visit the reclining Bade Hanuman Temple, and explore Anand Bhawan.",
    bestTime: "October to March",
    highlights: ["Triveni Sangam Boat Ride", "Bade Hanuman Ji Mandir", "Akshayavat & Patalpuri", "Alopi Devi Shaktipeeth"],
    defaultBg: "/images/pryagraj.jpg",
    packages: [
      { title: "2D / 1N Triveni Sangam Snan & Temple Darshan", price: "₹4,599", includes: "Hotel Stay, Sangam Boat, Local Sightseeing" }
    ]
  },
  {
    id: "mathura-vrindavan",
    name: "Mathura & Vrindavan",
    state: "Uttar Pradesh",
    country: "India",
    tagline: "Divine Braj Bhoomi of Shri Krishna",
    shortDesc: "Banke Bihari Temple, Prem Mandir, Shri Krishna Janmabhoomi, and Govardhan.",
    fullDetails:
      "Immerse yourself in the devotional melodies of Braj Bhoomi. Visit Shri Krishna Janmabhoomi and Vishram Ghat in Mathura, experience the divine darshan at Banke Bihari Temple, witness the evening illumination of Prem Mandir in Vrindavan, and perform Govardhan Parikrama.",
    bestTime: "October to March",
    highlights: ["Banke Bihari Mandir", "Prem Mandir Evening Light", "Shri Krishna Janmabhoomi", "Govardhan & Barsana"],
    defaultBg: "/images/vrindavan.jpg",
    packages: [
      { title: "2D / 1N Mathura - Vrindavan Braj Darshan", price: "₹4,899", includes: "Vrindavan Hotel, E-Rickshaw Temple Tour, Breakfast" },
      { title: "3D / 2N Complete Braj Yatra (Mathura - Vrindavan - Govardhan - Barsana)", price: "₹8,999", includes: "AC Cab, Stay, Breakfast & Guide" }
    ]
  }
];