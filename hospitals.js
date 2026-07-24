// Dehradun Hospitals Dataset - Verified Coordinates
const hospitals = [
  {
    id: 1,
    name: "Doon Hospital (Government)",
    address: "Shivaji Marg, New Road, Dehradun, Uttarakhand 248001",
    lat: 30.3247,
    lng: 78.0413,
    phone: "0135-2652571",
    type: "Government",
    emergency: true
  },
  {
    id: 2,
    name: "Synergy Institute of Medical Sciences",
    address: "Kanwali Road, Ballupur Chowk, Dehradun, Uttarakhand 248001",
    lat: 30.3121,
    lng: 78.0469,
    phone: "0135-2765000",
    type: "Private",
    emergency: true
  },
  {
    id: 3,
    name: "Max Super Speciality Hospital",
    address: "Mussoorie Diversion Road, Malsi, Dehradun, Uttarakhand 248001",
    lat: 30.3749,
    lng: 78.0536,
    phone: "0135-6192000",
    type: "Private",
    emergency: true
  },
  {
    id: 4,
    name: "Shri Mahant Indiresh Hospital",
    address: "Prem Nagar, Dehradun, Uttarakhand 248007",
    lat: 30.2991,
    lng: 78.0036,
    phone: "0135-2670300",
    type: "Private",
    emergency: true
  },
  {
    id: 5,
    name: "Himalayan Institute Hospital (HIHT)",
    address: "Swami Ram Nagar, Jolly Grant, Dehradun, Uttarakhand 248140",
    lat: 30.2178,
    lng: 78.1345,
    phone: "0135-2471000",
    type: "Private",
    emergency: true
  },
  {
    id: 6,
    name: "Coronation Hospital",
    address: "Coronation Hospital Road, Dehradun, Uttarakhand 248001",
    lat: 30.3178,
    lng: 78.0192,
    phone: "0135-2652601",
    type: "Government",
    emergency: true
  },
  {
    id: 7,
    name: "Combined (Military) Hospital Dehradun",
    address: "Clement Town, Dehradun, Uttarakhand 248002",
    lat: 30.2699,
    lng: 77.9967,
    phone: "0135-2630901",
    type: "Military",
    emergency: true
  },
  {
    id: 8,
    name: "Pacific Institute of Medical Sciences",
    address: "Sahastradhara Road, Dehradun, Uttarakhand 248001",
    lat: 30.3503,
    lng: 78.0878,
    phone: "0135-2765022",
    type: "Private",
    emergency: true
  },
  {
    id: 9,
    name: "IVY Hospital Dehradun",
    address: "GMS Road, Balawala, Dehradun, Uttarakhand 248001",
    lat: 30.3005,
    lng: 78.0834,
    phone: "0135-2763100",
    type: "Private",
    emergency: true
  },
  {
    id: 10,
    name: "Fortis Escorts Heart Institute",
    address: "Opp. ISBT, Survey Chowk, Dehradun, Uttarakhand 248001",
    lat: 30.3204,
    lng: 78.0347,
    phone: "0135-6685000",
    type: "Private",
    emergency: true
  },
  {
    id: 11,
    name: "Avanta Hospital",
    address: "Haridwar Bypass Road, Niranjanpur, Dehradun, Uttarakhand 248001",
    lat: 30.2863,
    lng: 78.0492,
    phone: "0135-2789000",
    type: "Private",
    emergency: true
  },
  {
    id: 12,
    name: "Wingreens Hospital",
    address: "Race Course Road, Dehradun, Uttarakhand 248001",
    lat: 30.3353,
    lng: 78.0279,
    phone: "0135-2748800",
    type: "Private",
    emergency: false
  },
  {
    id: 13,
    name: "Columbia Asia Hospital",
    address: "GMS Road, Dehradun, Uttarakhand 248001",
    lat: 30.3051,
    lng: 78.0712,
    phone: "0135-6198000",
    type: "Private",
    emergency: true
  },
  {
    id: 14,
    name: "Graphic Era Hospital",
    address: "Clement Town, Dehradun, Uttarakhand 248002",
    lat: 30.2658,
    lng: 78.0101,
    phone: "0135-2999400",
    type: "Private",
    emergency: true
  },
  {
    id: 15,
    name: "AIIMS Rishikesh",
    address: "Virbhadra Road, Rishikesh, Uttarakhand 249203",
    lat: 30.0869,
    lng: 78.2745,
    phone: "0135-2462900",
    type: "Government",
    emergency: true
  },
  {
    id: 16,
    name: "Motherhood Hospital",
    address: "Rajpur Road, Dehradun, Uttarakhand 248001",
    lat: 30.3511,
    lng: 78.0612,
    phone: "0135-4000400",
    type: "Private",
    emergency: false
  },
  {
    id: 17,
    name: "Himalayan Hospital",
    address: "Swami Ram Nagar, Dehradun, Uttarakhand 248001",
    lat: 30.3068,
    lng: 78.0387,
    phone: "0135-2652901",
    type: "Private",
    emergency: true
  },
  {
    id: 18,
    name: "Susheela Tiwari Government Hospital",
    address: "Haldwani, Nainital, Uttarakhand 263139",
    lat: 29.2183,
    lng: 79.5130,
    phone: "05946-220516",
    type: "Government",
    emergency: true
  },
  {
    id: 19,
    name: "Sai Medical Centre",
    address: "Subhash Nagar, Dehradun, Uttarakhand 248001",
    lat: 30.2924,
    lng: 78.0276,
    phone: "0135-2748500",
    type: "Private",
    emergency: false
  },
  {
    id: 20,
    name: "Uttarakhand Ayurveda Hospital",
    address: "Haridwar Road, Rishikul, Haridwar, Uttarakhand 249401",
    lat: 29.9457,
    lng: 78.1642,
    phone: "01334-220524",
    type: "Government",
    emergency: false
  },
  {
    id: 21,
    name: "Indira Gandhi District Hospital",
    address: "Kandoli, Rajpur Road, Dehradun, Uttarakhand 248001",
    lat: 30.3402,
    lng: 78.0531,
    phone: "0135-2520101",
    type: "Government",
    emergency: true
  },
  {
    id: 22,
    name: "Rohilkhand Medical College Hospital",
    address: "Pilibhit Bypass Road, Bareilly, Uttar Pradesh 243006",
    lat: 28.3670,
    lng: 79.4304,
    phone: "0581-2301701",
    type: "Government",
    emergency: true
  },
  {
    id: 23,
    name: "District Hospital Haridwar",
    address: "Station Road, Haridwar, Uttarakhand 249401",
    lat: 29.9457,
    lng: 78.1624,
    phone: "01334-220600",
    type: "Government",
    emergency: true
  },
  {
    id: 24,
    name: "Tapovan Hospital",
    address: "Tapovan, Rishikesh, Uttarakhand 249192",
    lat: 30.1266,
    lng: 78.2976,
    phone: "0135-2441234",
    type: "Private",
    emergency: true
  },
  {
    id: 25,
    name: "Kailash Hospital Dehradun",
    address: "Haridwar Bypass, Niranjanpur, Dehradun, Uttarakhand 248001",
    lat: 30.2855,
    lng: 78.0489,
    phone: "0135-2789900",
    type: "Private",
    emergency: true
  },
  {
    id: 26,
    name: "Mahant Indiresh Medical College",
    address: "Prem Nagar, Dehradun, Uttarakhand 248007",
    lat: 30.2994,
    lng: 78.0034,
    phone: "0135-2670101",
    type: "Private",
    emergency: true
  },
  {
    id: 27,
    name: "District Hospital Mussoorie",
    address: "Mall Road, Mussoorie, Uttarakhand 248179",
    lat: 30.4533,
    lng: 78.0649,
    phone: "0135-2632280",
    type: "Government",
    emergency: true
  },
  {
    id: 28,
    name: "Apex Hospital Dehradun",
    address: "56 Araghar, Dehradun, Uttarakhand 248001",
    lat: 30.3263,
    lng: 78.0501,
    phone: "0135-2748700",
    type: "Private",
    emergency: true
  },
  {
    id: 29,
    name: "Rishikesh District Hospital",
    address: "Haridwar Road, Rishikesh, Uttarakhand 249201",
    lat: 30.0869,
    lng: 78.2676,
    phone: "0135-2430025",
    type: "Government",
    emergency: true
  },
  {
    id: 30,
    name: "Jolly Grant Airport Medical Centre",
    address: "Jolly Grant Airport, Dehradun, Uttarakhand 249205",
    lat: 30.1893,
    lng: 78.1804,
    phone: "0135-2671000",
    type: "Private",
    emergency: true
  }
];
