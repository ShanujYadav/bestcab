import delhi from '../../assets/tourpackage/1.webp';
import jaipur from '../../assets/tourpackage/2.webp';
import udaipur from '../../assets/tourpackage/3.webp';
import bikaner from '../../assets/tourpackage/5.webp';
import agra from '../../assets/tourpackage/8.webp';
import manali from '../../assets/tourpackage/9.webp';
import jodhpur from '../../assets/tourpackage/jodhpur.webp';
import mumbai from '../../assets/tourpackage/mumbai.webp'
import kota from '../../assets/tourpackage/kota.webp'
import gurugram from '../../assets/tourpackage/gurugram.webp'
import noida from '../../assets/tourpackage/noida.webp'
import ajmer from '../../assets/tourpackage/ajmer.webp'
import pushkar from '../../assets/tourpackage/pushkar.webp'
import ahmedabad from '../../assets/tourpackage/ahmedabad.webp'
import chandigarh from '../../assets/tourpackage/chandigarh.webp'

export const cities = [
  {
    key: "delhi",
    name: "Delhi",
    img: delhi,
    rating: "4.8 (210 reviews)",
    description:
      "Book top-rated Delhi taxi services for local and outstation travel. We provide one-way and round-trip taxi services to nearby cities like Jaipur, Agra, and Chandigarh. Whether for business or leisure, our taxis ensure comfort and reliability.",
    routes: ["Delhi to Jaipur", "Delhi to Agra", "Delhi to Chandigarh", "Delhi to Gurugram", "Delhi to Noida", "Delhi to Manali"],
  },
  {
    key: "bikaner",
    name: "Bikaner",
    img: bikaner,
    rating: "4.9 (125 reviews)",
    description:
      "Explore Rajasthan with top-rated Bikaner taxi services. We offer one-way and round-trip cabs for destinations like Jodhpur, Jaipur, and Udaipur. Perfect for tourists and residents traveling for work or leisure.",
    routes: ["Bikaner to Jodhpur", "Bikaner to Jaipur", "Bikaner to Udaipur", "Bikaner to Mount Abu", "Bikaner to Ajmer", "Bikaner to Delhi"],
  },
  {
    key: "agra",
    name: "Agra",
    img: agra,
    rating: "4.7 (110 reviews)",
    description:
      "Reliable Agra taxi services for your trips to Delhi, Jaipur, and Mathura. Our one-way and round-trip taxis provide comfort and timely service for sightseeing or business travel.",
    routes: ["Agra to Delhi", "Agra to Jaipur", "Agra to Mathura", "Agra to Bharatpur", "Agra to Noida", "Agra to Gurugram"],
  },
  {
    key: "udaipur",
    name: "Udaipur",
    img: udaipur,
    rating: "4.9 (140 reviews)",
    description:
      "Hire Udaipur taxi services for sightseeing in the Lake City or trips to nearby destinations. We offer one-way and round-trip cabs for tourists and locals alike.",
    routes: ["Udaipur to Mount Abu", "Udaipur to Jaipur", "Udaipur to Jodhpur", "Udaipur to Ahmedabad", "Udaipur to Bikaner", "Udaipur to Ajmer"],
  },
  {
    key: "manali",
    name: "Manali",
    img: manali,
    rating: "4.8 (130 reviews)",
    description:
      "Comfortable and safe Manali taxi services for hill station travel. Perfect for tourists visiting Rohtang Pass, Solang Valley, or traveling to nearby towns.",
    routes: ["Manali to Shimla", "Manali to Kullu", "Manali to Chandigarh", "Manali to Delhi", "Manali to Manikaran", "Manali to Leh"],
  },
  {
    key: "jodhpur",
    name: "Jodhpur",
    img: jodhpur,
    rating: "4.8 (160 reviews)",
    description:
      "Reliable Jodhpur taxi services for both local sightseeing and outstation trips. Explore Mehrangarh Fort, Jaswant Thada, and nearby Rajasthan cities with ease.",
    routes: ["Jodhpur to Bikaner", "Jodhpur to Jaipur", "Jodhpur to Udaipur", "Jodhpur to Mount Abu", "Jodhpur to Ajmer", "Jodhpur to Delhi"],
  },
  {
    key: "jaipur",
    name: "Jaipur",
    img: jaipur,
    rating: "4.7 (180 reviews)",
    description:
      "Comfortable Jaipur taxi services for local sightseeing in the Pink City and trips to nearby cities. We provide one-way and round-trip options for all travelers.",
    routes: ["Jaipur to Delhi", "Jaipur to Udaipur", "Jaipur to Jodhpur", "Jaipur to Ajmer", "Jaipur to Pushkar", "Jaipur to Kota"],
  },
  {
    key: "kota",
    name: "Kota",
    img: kota,
    rating: "4.6 (115 reviews)",
    description:
      "Kota taxi services for both educational trips and leisure travel. Convenient one-way and round-trip services to nearby cities like Jaipur and Bundi.",
    routes: ["Kota to Jaipur", "Kota to Bundi", "Kota to Udaipur", "Kota to Delhi", "Kota to Ajmer", "Kota to Jodhpur"],
  },
  {
    key: "gurgaon",
    name: "Gurgaon",
    img: gurugram,
    rating: "4.7 (170 reviews)",
    description:
      "Gurgaon taxi services for business and leisure trips. One-way and round-trip cabs to Delhi, Noida, and surrounding NCR regions with professional drivers.",
    routes: ["Gurgaon to Delhi", "Gurgaon to Noida", "Gurgaon to Faridabad", "Gurgaon to Manesar", "Gurgaon to Jaipur", "Gurgaon to Agra"],
  },
  {
    key: "noida",
    name: "Noida",
    img: noida,
    rating: "4.6 (150 reviews)",
    description:
      "Noida taxi services for commuting and outstation trips. Reliable cabs for Delhi NCR destinations and nearby cities, ideal for both office and leisure travel.",
    routes: ["Noida to Delhi", "Noida to Gurugram", "Noida to Faridabad", "Noida to Agra", "Noida to Jaipur", "Noida to Chandigarh"],
  },
  {
    key: "ajmer",
    name: "Ajmer",
    img: ajmer,
    rating: "4.7 (120 reviews)",
    description:
      "Ajmer taxi services for travel to Pushkar, Jaipur, and nearby Rajasthan destinations. Comfortable and punctual taxis for sightseeing or local trips.",
    routes: ["Ajmer to Jaipur", "Ajmer to Pushkar", "Ajmer to Delhi", "Ajmer to Udaipur", "Ajmer to Jodhpur", "Ajmer to Bikaner"],
  },
  {
    key: "pushkar",
    name: "Pushkar",
    img: pushkar,
    rating: "4.6 (110 reviews)",
    description:
      "Pushkar taxi services for religious tourism and sightseeing. Easy trips to Ajmer, Jaipur, and nearby towns with safe and reliable cabs.",
    routes: ["Pushkar to Ajmer", "Pushkar to Jaipur", "Pushkar to Delhi", "Pushkar to Udaipur", "Pushkar to Jodhpur", "Pushkar to Bikaner"],
  },
  {
    key: "ahmedabad",
    name: "Ahmedabad",
    img: ahmedabad,
    rating: "4.7 (130 reviews)",
    description:
      "Ahmedabad taxi services for local sightseeing and outstation travel. One-way and round-trip cabs to nearby cities like Vadodara, Surat, and Udaipur.",
    routes: ["Ahmedabad to Vadodara", "Ahmedabad to Surat", "Ahmedabad to Udaipur", "Ahmedabad to Rajkot", "Ahmedabad to Mumbai", "Ahmedabad to Jaipur"],
  },
  {
    key: "mumbai",
    name: "Mumbai",
    img: mumbai,
    rating: "4.6 (145 reviews)",
    description:
      "Mumbai taxi services for local and long-distance travel. Reliable cabs for business trips, sightseeing, and airport transfers.",
    routes: ["Mumbai to Pune", "Mumbai to Lonavala", "Mumbai to Nashik", "Mumbai to Ahmedabad", "Mumbai to Jaipur", "Mumbai to Goa"],
  },
  {
    key: "chandigarh",
    name: "Chandigarh",
    img: chandigarh,
    rating: "4.7 (135 reviews)",
    description:
      "Chandigarh taxi services for local and nearby city travel. Comfortable taxis to Panchkula, Mohali, Delhi, and beyond.",
    routes: ["Chandigarh to Panchkula", "Chandigarh to Mohali", "Chandigarh to Delhi", "Chandigarh to Ambala", "Chandigarh to Jaipur", "Chandigarh to Manali"],
  },
];
