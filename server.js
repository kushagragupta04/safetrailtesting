// server.js
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000; // Render gives a dynamic port

// Sample data (expand this list as needed)
const data = [
  {
    "district": "Gautam Buddha Nagar",
    "city": "Noida",
    "locations": [
      {
        "name": "Okhla Bird Sanctuary",
        "lat": 28.5633,
        "lng": 77.3195
      },
      {
        "name": "Worlds of Wonder",
        "lat": 28.5639,
        "lng": 77.3243
      },
      {
        "name": "ISKCON Temple",
        "lat": 28.5727,
        "lng": 77.3259
      }
    ]
  },
  {
    "district": "Ernakulam",
    "city": "Kochi",
    "locations": [
      {
        "name": "Fort Kochi",
        "lat": 9.967,
        "lng": 76.242
      },
      {
        "name": "Mattancherry Palace",
        "lat": 9.957,
        "lng": 76.262
      },
      {
        "name": "Marine Drive",
        "lat": 9.972,
        "lng": 76.275
      }
    ]
  },
  {
    "district": "North Goa",
    "city": "Panaji",
    "locations": [
      {
        "name": "Basilica of Bom Jesus",
        "lat": 15.5008,
        "lng": 73.9113
      },
      {
        "name": "Fort Aguada",
        "lat": 15.4955,
        "lng": 73.773
      },
      {
        "name": "Dudhsagar Falls",
        "lat": 15.3149,
        "lng": 74.2255
      }
    ]
  },
  {
    "district": "Guntur",
    "city": "Amaravati",
    "locations": [
      {
        "name": "Undavalli Caves",
        "lat": 16.486,
        "lng": 80.575
      },
      {
        "name": "Bhavani Island",
        "lat": 16.516,
        "lng": 80.647
      },
      {
        "name": "Prakasam Barrage",
        "lat": 16.512,
        "lng": 80.627
      }
    ]
  },
  {
    "district": "Dehradun",
    "city": "Rishikesh",
    "locations": [
      {
        "name": "Laxman Jhula",
        "lat": 30.1197,
        "lng": 78.3188
      },
      {
        "name": "Ram Jhula",
        "lat": 30.1068,
        "lng": 78.3072
      },
      {
        "name": "Triveni Ghat",
        "lat": 30.0911,
        "lng": 78.2974
      }
    ]
  },
  {
    "district": "Haridwar",
    "city": "Haridwar",
    "locations": [
      {
        "name": "Har Ki Pauri",
        "lat": 29.958,
        "lng": 78.163
      },
      {
        "name": "Mansa Devi Temple",
        "lat": 29.957,
        "lng": 78.166
      },
      {
        "name": "Chandi Devi Temple",
        "lat": 29.946,
        "lng": 78.172
      }
    ]
  },
  {
    "district": "Durg",
    "city": "Bhilai",
    "locations": [
      {
        "name": "Maitri Bagh",
        "lat": 21.2291,
        "lng": 81.393
      },
      {
        "name": "Civic Centre",
        "lat": 21.2299,
        "lng": 81.391
      },
      {
        "name": "Bhilai Steel Plant",
        "lat": 21.218,
        "lng": 81.399
      }
    ]
  },
  {
    "district": "Pali",
    "city": "Jodhpur",
    "locations": [
      {
        "name": "Mehrangarh Fort",
        "lat": 26.299,
        "lng": 73.023
      },
      {
        "name": "Umaid Bhawan Palace",
        "lat": 26.269,
        "lng": 73.045
      },
      {
        "name": "Jaswant Thada",
        "lat": 26.297,
        "lng": 73.024
      }
    ]
  },
  {
    "district": "Jalpaiguri",
    "city": "Siliguri",
    "locations": [
      {
        "name": "Coronation Bridge",
        "lat": 26.904,
        "lng": 88.455
      },
      {
        "name": "Salugara Monastery",
        "lat": 26.741,
        "lng": 88.423
      },
      {
        "name": "Mahakal Temple",
        "lat": 26.732,
        "lng": 88.425
      }
    ]
  },
  {
    "district": "Coimbatore",
    "city": "Pollachi",
    "locations": [
      {
        "name": "Parambikulam Tiger Reserve",
        "lat": 10.428,
        "lng": 76.78
      },
      {
        "name": "Anamalai Tiger Reserve",
        "lat": 10.37,
        "lng": 77.01
      },
      {
        "name": "Arivanacham",
        "lat": 10.669,
        "lng": 76.993
      }
    ]
  },
  {
    "district": "Kanchipuram",
    "city": "Mahabalipuram",
    "locations": [
      {
        "name": "Shore Temple",
        "lat": 12.617,
        "lng": 80.191
      },
      {
        "name": "Pancha Rathas",
        "lat": 12.619,
        "lng": 80.191
      },
      {
        "name": "Krishna's Butterball",
        "lat": 12.62,
        "lng": 80.191
      }
    ]
  },
  {
    "district": "Dindigul",
    "city": "Kodaikanal",
    "locations": [
      {
        "name": "Kodaikanal Lake",
        "lat": 10.231,
        "lng": 77.499
      },
      {
        "name": "Coaker's Walk",
        "lat": 10.231,
        "lng": 77.502
      },
      {
        "name": "Pillar Rocks",
        "lat": 10.21,
        "lng": 77.469
      }
    ]
  },
  {
    "district": "Alappuzha",
    "city": "Alleppey",
    "locations": [
      {
        "name": "Alappuzha Beach",
        "lat": 9.497,
        "lng": 76.326
      },
      {
        "name": "Krishnapuram Palace",
        "lat": 9.176,
        "lng": 76.516
      },
      {
        "name": "Alappuzha Lighthouse",
        "lat": 9.492,
        "lng": 76.325
      }
    ]
  },
  {
    "district": "Palghar",
    "city": "Virar",
    "locations": [
      {
        "name": "Jivdani Temple",
        "lat": 19.467,
        "lng": 72.802
      },
      {
        "name": "Vajreshwari Temple",
        "lat": 19.47,
        "lng": 73.01
      },
      {
        "name": "Arnala Beach",
        "lat": 19.43,
        "lng": 72.766
      }
    ]
  },
  {
    "district": "Nashik",
    "city": "Sinnar",
    "locations": [
      {
        "name": "Gondeshwar Temple",
        "lat": 19.988,
        "lng": 74.022
      },
      {
        "name": "Gargoti Museum",
        "lat": 19.957,
        "lng": 73.992
      },
      {
        "name": "Devlali Camp",
        "lat": 19.95,
        "lng": 73.99
      }
    ]
  },
  {
    "district": "Kullu",
    "city": "Manali",
    "locations": [
      {
        "name": "Hadimba Devi Temple",
        "lat": 32.247,
        "lng": 77.189
      },
      {
        "name": "Solang Valley",
        "lat": 32.316,
        "lng": 77.165
      },
      {
        "name": "Rohtang Pass",
        "lat": 32.378,
        "lng": 77.247
      }
    ]
  },
  {
    "district": "Sonepat",
    "city": "Murthal",
    "locations": [
      {
        "name": "Amrik Sukhdev Dhaba",
        "lat": 28.981,
        "lng": 77.054
      },
      {
        "name": "Sukhdev Dhaba",
        "lat": 28.981,
        "lng": 77.054
      },
      {
        "name": "Haveli",
        "lat": 28.978,
        "lng": 77.053
      }
    ]
  },
  {
    "district": "Bhubaneswar",
    "city": "Puri",
    "locations": [
      {
        "name": "Jagannath Temple",
        "lat": 19.804,
        "lng": 85.829
      },
      {
        "name": "Puri Beach",
        "lat": 19.799,
        "lng": 85.834
      },
      {
        "name": "Konark Sun Temple",
        "lat": 19.886,
        "lng": 86.096
      }
    ]
  },
  {
    "district": "Ambala",
    "city": "Kurukshetra",
    "locations": [
      {
        "name": "Brahma Sarovar",
        "lat": 29.972,
        "lng": 76.88
      },
      {
        "name": "Jyotisar",
        "lat": 29.981,
        "lng": 76.82
      },
      {
        "name": "Sthaneshwar Mahadev Temple",
        "lat": 29.967,
        "lng": 76.817
      }
    ]
  },
  {
    "district": "Raigad",
    "city": "Alibag",
    "locations": [
      {
        "name": "Alibag Beach",
        "lat": 18.65,
        "lng": 72.871
      },
      {
        "name": "Kolaba Fort",
        "lat": 18.656,
        "lng": 72.871
      },
      {
        "name": "Kihim Beach",
        "lat": 18.721,
        "lng": 72.89
      }
    ]
  },
  {
    "district": "Navsari",
    "city": "Daman",
    "locations": [
      {
        "name": "Moti Daman Fort",
        "lat": 20.412,
        "lng": 72.836
      },
      {
        "name": "Jampore Beach",
        "lat": 20.407,
        "lng": 72.84
      },
      {
        "name": "Devka Beach",
        "lat": 20.457,
        "lng": 72.846
      }
    ]
  },
  {
    "district": "Junagadh",
    "city": "Girnar",
    "locations": [
      {
        "name": "Girnar Jain Temples",
        "lat": 21.528,
        "lng": 70.551
      },
      {
        "name": "Girnar Mountain",
        "lat": 21.512,
        "lng": 70.528
      },
      {
        "name": "Mahabat Maqbara",
        "lat": 21.522,
        "lng": 70.46
      }
    ]
  },
  {
    "district": "East Godavari",
    "city": "Rajamahendravaram",
    "locations": [
      {
        "name": "Godavari Bridge",
        "lat": 16.993,
        "lng": 81.769
      },
      {
        "name": "Papi Kondalu",
        "lat": 17.52,
        "lng": 81.65
      },
      {
        "name": "Kotilingeswara Temple",
        "lat": 17.001,
        "lng": 81.766
      }
    ]
  },
  {
    "district": "Visakhapatnam",
    "city": "Araku Valley",
    "locations": [
      {
        "name": "Borra Caves",
        "lat": 18.257,
        "lng": 83.054
      },
      {
        "name": "Katiki Waterfalls",
        "lat": 18.293,
        "lng": 82.99
      },
      {
        "name": "Ananthagiri Coffee Plantations",
        "lat": 18.28,
        "lng": 82.87
      }
    ]
  },
  {
    "district": "Prakasam",
    "city": "Ongole",
    "locations": [
      {
        "name": "Prakasam Barrage",
        "lat": 16.512,
        "lng": 80.627
      },
      {
        "name": "Sri Veera Anjaneya Swamy Temple",
        "lat": 15.512,
        "lng": 80.05
      },
      {
        "name": "Kothapatnam Beach",
        "lat": 15.508,
        "lng": 80.126
      }
    ]
  },
  {
    "district": "Sonbhadra",
    "city": "Vindhyachal",
    "locations": [
      {
        "name": "Vindhyachal Temple",
        "lat": 25.161,
        "lng": 82.505
      },
      {
        "name": "Ashtabhuja Temple",
        "lat": 25.17,
        "lng": 82.51
      },
      {
        "name": "Kali Khoh Temple",
        "lat": 25.17,
        "lng": 82.51
      }
    ]
  },
  {
    "district": "Barabanki",
    "city": "Nawabganj",
    "locations": [
      {
        "name": "Dew Shariff",
        "lat": 26.96,
        "lng": 81.28
      },
      {
        "name": "Maa Kunteshwari Devi Temple",
        "lat": 26.95,
        "lng": 81.27
      },
      {
        "name": "Lohangi Teela",
        "lat": 26.96,
        "lng": 81.28
      }
    ]
  },
  {
    "district": "Moradabad",
    "city": "Rampur",
    "locations": [
      {
        "name": "Raza Library",
        "lat": 28.804,
        "lng": 79.034
      },
      {
        "name": "Rampur Fort",
        "lat": 28.803,
        "lng": 79.028
      },
      {
        "name": "Juma Masjid",
        "lat": 28.812,
        "lng": 79.025
      }
    ]
  },
  {
    "district": "Bareilly",
    "city": "Bareilly",
    "locations": [
      {
        "name": "Alakhnath Temple",
        "lat": 28.36,
        "lng": 79.41
      },
      {
        "name": "Dargah-e-Ala Hazrat",
        "lat": 28.36,
        "lng": 79.41
      },
      {
        "name": "Trikuta Mandir",
        "lat": 28.358,
        "lng": 79.412
      }
    ]
  },
  {
    "district": "Kolhapur",
    "city": "Kolhapur",
    "locations": [
      {
        "name": "Mahalakshmi Temple",
        "lat": 16.697,
        "lng": 74.23
      },
      {
        "name": "New Palace",
        "lat": 16.702,
        "lng": 74.238
      },
      {
        "name": "Rankala Lake",
        "lat": 16.691,
        "lng": 74.218
      }
    ]
  },
  {
    "district": "Dhule",
    "city": "Shirpur",
    "locations": [
      {
        "name": "Shirpur Fort",
        "lat": 21.365,
        "lng": 74.887
      },
      {
        "name": "Siddheshwar Temple",
        "lat": 21.363,
        "lng": 74.885
      },
      {
        "name": "Narmada River",
        "lat": 21.78,
        "lng": 74.49
      }
    ]
  },
  {
    "district": "Ahmednagar",
    "city": "Shirdi",
    "locations": [
      {
        "name": "Sai Baba Temple",
        "lat": 19.764,
        "lng": 74.475
      },
      {
        "name": "Samadhi Mandir",
        "lat": 19.764,
        "lng": 74.475
      },
      {
        "name": "Dwarkamai Masjid",
        "lat": 19.765,
        "lng": 74.474
      }
    ]
  },
  {
    "district": "Sivaganga",
    "city": "Karaikudi",
    "locations": [
      {
        "name": "Chettinad Palace",
        "lat": 10.158,
        "lng": 78.784
      },
      {
        "name": "Athangudi Palace",
        "lat": 10.16,
        "lng": 78.85
      },
      {
        "name": "Pillayarpatti Pillaiyar Temple",
        "lat": 10.174,
        "lng": 78.769
      }
    ]
  },
  {
    "district": "Thane",
    "city": "Navi Mumbai",
    "locations": [
      {
        "name": "Wonders Park",
        "lat": 19.043,
        "lng": 73.016
      },
      {
        "name": "Seawoods Grand Central Mall",
        "lat": 19.014,
        "lng": 73.003
      },
      {
        "name": "Parsik Hill",
        "lat": 19.145,
        "lng": 73.033
      }
    ]
  },
  {
    "district": "Kanchipuram",
    "city": "Vellore",
    "locations": [
      {
        "name": "Vellore Fort",
        "lat": 12.923,
        "lng": 79.132
      },
      {
        "name": "Sripuram Golden Temple",
        "lat": 12.871,
        "lng": 79.083
      },
      {
        "name": "Jalakandeswarar Temple",
        "lat": 12.924,
        "lng": 79.132
      }
    ]
  },
  {
    "district": "Tirunelveli",
    "city": "Kanyakumari",
    "locations": [
      {
        "name": "Vivekananda Rock Memorial",
        "lat": 8.077,
        "lng": 77.549
      },
      {
        "name": "Thiruvalluvar Statue",
        "lat": 8.077,
        "lng": 77.549
      },
      {
        "name": "Kanyakumari Beach",
        "lat": 8.080,
        "lng": 77.545
      }
    ]
  },
  {
    "district": "Idukki",
    "city": "Munnar",
    "locations": [
      {
        "name": "Eravikulam National Park",
        "lat": 10.187,
        "lng": 77.058
      },
      {
        "name": "Mattupetty Dam",
        "lat": 10.082,
        "lng": 77.106
      },
      {
        "name": "Anamudi Peak",
        "lat": 10.165,
        "lng": 77.042
      }
    ]
  },
  {
    "district": "Wayanad",
    "city": "Sultan Bathery",
    "locations": [
      {
        "name": "Edakkal Caves",
        "lat": 11.602,
        "lng": 76.242
      },
      {
        "name": "Wayanad Wildlife Sanctuary",
        "lat": 11.69,
        "lng": 76.25
      },
      {
        "name": "Jain Temple",
        "lat": 11.666,
        "lng": 76.273
      }
    ]
  },
  {
    "district": "Sikkim",
    "city": "Gangtok",
    "locations": [
      {
        "name": "Tsomgo Lake",
        "lat": 27.398,
        "lng": 88.756
      },
      {
        "name": "Rumtek Monastery",
        "lat": 27.28,
        "lng": 88.58
      },
      {
        "name": "Nathula Pass",
        "lat": 27.387,
        "lng": 88.825
      }
    ]
  },
  {
    "district": "Darjeeling",
    "city": "Kalimpong",
    "locations": [
      {
        "name": "Durpin Monastery",
        "lat": 27.062,
        "lng": 88.469
      },
      {
        "name": "Pine View Nursery",
        "lat": 27.069,
        "lng": 88.475
      },
      {
        "name": "Lava",
        "lat": 27.051,
        "lng": 88.643
      }
    ]
  },
  {
    "district": "Darjeeling",
    "city": "Kurseong",
    "locations": [
      {
        "name": "Eagle's Craig",
        "lat": 26.883,
        "lng": 88.27
      },
      {
        "name": "Ambotia Shiv Mandir",
        "lat": 26.886,
        "lng": 88.271
      },
      {
        "name": "Giddapahar View Point",
        "lat": 26.882,
        "lng": 88.27
      }
    ]
  },
  {
    "district": "Diu",
    "city": "Diu",
    "locations": [
      {
        "name": "Diu Fort",
        "lat": 20.71,
        "lng": 70.993
      },
      {
        "name": "Naida Caves",
        "lat": 20.718,
        "lng": 70.985
      },
      {
        "name": "Ghoghla Beach",
        "lat": 20.73,
        "lng": 70.97
      }
    ]
  },
  {
    "district": "Jaisalmer",
    "city": "Jaisalmer",
    "locations": [
      {
        "name": "Jaisalmer Fort",
        "lat": 26.914,
        "lng": 70.906
      },
      {
        "name": "Patwon Ki Haveli",
        "lat": 26.914,
        "lng": 70.904
      },
      {
        "name": "Gadisar Lake",
        "lat": 26.903,
        "lng": 70.912
      }
    ]
  },
  {
    "district": "Ujjain",
    "city": "Ujjain",
    "locations": [
      {
        "name": "Mahakaleshwar Jyotirlinga",
        "lat": 23.176,
        "lng": 75.766
      },
      {
        "name": "Kal Bhairav Temple",
        "lat": 23.199,
        "lng": 75.787
      },
      {
        "name": "Ram Ghat",
        "lat": 23.181,
        "lng": 75.772
      }
    ]
  },
  {
    "district": "Nashik",
    "city": "Igatpuri",
    "locations": [
      {
        "name": "Bhatsa River Valley",
        "lat": 19.702,
        "lng": 73.491
      },
      {
        "name": "Vipassana International Academy",
        "lat": 19.664,
        "lng": 73.488
      },
      {
        "name": "Kalsubai Peak",
        "lat": 19.619,
        "lng": 73.711
      }
    ]
  },
  {
    "district": "Thane",
    "city": "Kalyan",
    "locations": [
      {
        "name": "Kala Talab",
        "lat": 19.239,
        "lng": 73.136
      },
      {
        "name": "Durgadi Fort",
        "lat": 19.237,
        "lng": 73.133
      },
      {
        "name": "Malanggad",
        "lat": 19.227,
        "lng": 73.187
      }
    ]
  },
  {
    "district": "Raigad",
    "city": "Karjat",
    "locations": [
      {
        "name": "Kondana Caves",
        "lat": 18.914,
        "lng": 73.328
      },
      {
        "name": "Peth Fort",
        "lat": 19.006,
        "lng": 73.468
      },
      {
        "name": "Bhor Ghat",
        "lat": 18.784,
        "lng": 73.342
      }
    ]
  },
  {
    "district": "Kollam",
    "city": "Kollam",
    "locations": [
      {
        "name": "Jatayu Earth's Center",
        "lat": 8.87,
        "lng": 76.85
      },
      {
        "name": "Thenmala Dam",
        "lat": 8.92,
        "lng": 77.06
      },
      {
        "name": "Thangassery Lighthouse",
        "lat": 8.878,
        "lng": 76.57
      }
    ]
  },
  {
    "district": "Kanniyakumari",
    "city": "Padmanabhapuram",
    "locations": [
      {
        "name": "Padmanabhapuram Palace",
        "lat": 8.358,
        "lng": 77.337
      },
      {
        "name": "Thirparappu Falls",
        "lat": 8.441,
        "lng": 77.33
      },
      {
        "name": "Mathur Aqueduct",
        "lat": 8.366,
        "lng": 77.348
      }
    ]
  },
  {
    "district": "Nilgiris",
    "city": "Coonoor",
    "locations": [
      {
        "name": "Dolphin's Nose",
        "lat": 11.332,
        "lng": 76.82
      },
      {
        "name": "Sim's Park",
        "lat": 11.346,
        "lng": 76.79
      },
      {
        "name": "Lamb's Rock",
        "lat": 11.365,
        "lng": 76.829
      }
    ]
  },
  {
    "district": "Tiruchirappalli",
    "city": "Srirangam",
    "locations": [
      {
        "name": "Sri Ranganathaswamy Temple",
        "lat": 10.86,
        "lng": 78.69
      },
      {
        "name": "Jambukeswarar Temple",
        "lat": 10.849,
        "lng": 78.707
      },
      {
        "name": "Rockfort Temple",
        "lat": 10.825,
        "lng": 78.685
      }
    ]
  },
  {
    "district": "Thiruvananthapuram",
    "city": "Varkala",
    "locations": [
      {
        "name": "Varkala Beach",
        "lat": 8.736,
        "lng": 76.702
      },
      {
        "name": "Varkala Cliff",
        "lat": 8.739,
        "lng": 76.703
      },
      {
        "name": "Janardanaswamy Temple",
        "lat": 8.734,
        "lng": 76.704
      }
    ]
  },
  {
    "district": "Hoshiarpur",
    "city": "Dharamshala",
    "locations": [
      {
        "name": "Dalai Lama Temple Complex",
        "lat": 32.235,
        "lng": 76.32
      },
      {
        "name": "Bhagsunag Falls",
        "lat": 32.253,
        "lng": 76.331
      },
      {
        "name": "St. John in the Wilderness",
        "lat": 32.227,
        "lng": 76.315
      }
    ]
  },
  {
    "district": "Amritsar",
    "city": "Wagah",
    "locations": [
      {
        "name": "Wagah Border Ceremony",
        "lat": 31.574,
        "lng": 74.572
      },
      {
        "name": "Golden Temple",
        "lat": 31.620,
        "lng": 74.876
      },
      {
        "name": "Jallianwala Bagh",
        "lat": 31.620,
        "lng": 74.876
      }
    ]
  },
  {
    "district": "Kasaragod",
    "city": "Bekal",
    "locations": [
      {
        "name": "Bekal Fort",
        "lat": 12.392,
        "lng": 75.02
      },
      {
        "name": "Bekal Beach",
        "lat": 12.39,
        "lng": 75.02
      },
      {
        "name": "Chandragiri Fort",
        "lat": 12.484,
        "lng": 74.981
      }
    ]
  },
  {
    "district": "Kheda",
    "city": "Nadiad",
    "locations": [
      {
        "name": "Santram Mandir",
        "lat": 22.695,
        "lng": 72.863
      },
      {
        "name": "Mai Mandir",
        "lat": 22.696,
        "lng": 72.862
      },
      {
        "name": "Shri Narayan Sai Dham",
        "lat": 22.698,
        "lng": 72.864
      }
    ]
  },
  {
    "district": "Sabarkantha",
    "city": "Himmatnagar",
    "locations": [
      {
        "name": "Hathmati River",
        "lat": 23.6,
        "lng": 72.96
      },
      {
        "name": "Mahakali Temple",
        "lat": 23.601,
        "lng": 72.955
      },
      {
        "name": "Himmatsinhaji Garden",
        "lat": 23.606,
        "lng": 72.952
      }
    ]
  },
  {
    "district": "Udupi",
    "city": "Manipal",
    "locations": [
      {
        "name": "End Point",
        "lat": 13.35,
        "lng": 74.78
      },
      {
        "name": "Manipal Lake",
        "lat": 13.34,
        "lng": 74.79
      },
      {
        "name": "Hasta Shilpa Heritage Village",
        "lat": 13.351,
        "lng": 74.789
      }
    ]
  },
  {
    "district": "Madurai",
    "city": "Madurai",
    "locations": [
      {
        "name": "Meenakshi Amman Temple",
        "lat": 9.920,
        "lng": 78.118
      },
      {
        "name": "Thirumalai Nayakkar Mahal",
        "lat": 9.916,
        "lng": 78.121
      },
      {
        "name": "Gandhi Memorial Museum",
        "lat": 9.932,
        "lng": 78.134
      }
    ]
  },
  {
    "district": "Mysore",
    "city": "Srirangapatna",
    "locations": [
      {
        "name": "Tipu Sultan's Summer Palace",
        "lat": 12.417,
        "lng": 76.67
      },
      {
        "name": "Sri Ranganathaswamy Temple",
        "lat": 12.42,
        "lng": 76.68
      },
      {
        "name": "Gumbaz",
        "lat": 12.423,
        "lng": 76.685
      }
    ]
  },
  {
    "district": "Jammu",
    "city": "Katra",
    "locations": [
      {
        "name": "Vaishno Devi Temple",
        "lat": 32.991,
        "lng": 74.915
      },
      {
        "name": "Bhairavnath Temple",
        "lat": 33.001,
        "lng": 74.912
      },
      {
        "name": "Ardhkuwari Cave",
        "lat": 32.998,
        "lng": 74.913
      }
    ]
  },
  {
    "district": "Kullu",
    "city": "Kasol",
    "locations": [
      {
        "name": "Parvati Valley",
        "lat": 32.00,
        "lng": 77.31
      },
      {
        "name": "Manikaran Sahib",
        "lat": 32.029,
        "lng": 77.317
      },
      {
        "name": "Chalal",
        "lat": 32.008,
        "lng": 77.265
      }
    ]
  },
  {
    "district": "Shimla",
    "city": "Shimla",
    "locations": [
      {
        "name": "The Ridge",
        "lat": 31.103,
        "lng": 77.172
      },
      {
        "name": "Jakhu Temple",
        "lat": 31.106,
        "lng": 77.178
      },
      {
        "name": "Mall Road",
        "lat": 31.104,
        "lng": 77.171
      }
    ]
  },
  {
    "district": "Chamba",
    "city": "Dalhousie",
    "locations": [
      {
        "name": "Khajjiar Lake",
        "lat": 32.553,
        "lng": 76.071
      },
      {
        "name": "St. Francis' Church",
        "lat": 32.545,
        "lng": 75.996
      },
      {
        "name": "Dainkund Peak",
        "lat": 32.544,
        "lng": 76.012
      }
    ]
  },
  {
    "district": "Pauri Garhwal",
    "city": "Lansdowne",
    "locations": [
      {
        "name": "Bhulla Lake",
        "lat": 29.839,
        "lng": 78.683
      },
      {
        "name": "St. Mary's Church",
        "lat": 29.843,
        "lng": 78.688
      },
      {
        "name": "Tip-in-Top Point",
        "lat": 29.846,
        "lng": 78.691
      }
    ]
  },
  {
    "district": "Nainital",
    "city": "Nainital",
    "locations": [
      {
        "name": "Naini Lake",
        "lat": 29.39,
        "lng": 79.45
      },
      {
        "name": "Naina Devi Temple",
        "lat": 29.395,
        "lng": 79.458
      },
      {
        "name": "Tiffin Top",
        "lat": 29.387,
        "lng": 79.467
      }
    ]
  },
  {
    "district": "Mizoram",
    "city": "Aizawl",
    "locations": [
      {
        "name": "Solomon's Temple",
        "lat": 23.729,
        "lng": 92.68
      },
      {
        "name": "Durtlang Hills",
        "lat": 23.75,
        "lng": 92.74
      },
      {
        "name": "Reiek Tlang",
        "lat": 23.864,
        "lng": 92.59
      }
    ]
  },
  {
    "district": "Ranga Reddy",
    "city": "Shamshabad",
    "locations": [
      {
        "name": "Shamirpet Lake",
        "lat": 17.653,
        "lng": 78.574
      },
      {
        "name": "Keesaragutta Temple",
        "lat": 17.514,
        "lng": 78.67
      },
      {
        "name": "Chowmahalla Palace",
        "lat": 17.36,
        "lng": 78.473
      }
    ]
  },
  {
    "district": "North 24 Parganas",
    "city": "Barasat",
    "locations": [
      {
        "name": "Belur Math",
        "lat": 22.62,
        "lng": 88.35
      },
      {
        "name": "Dakshineswar Kali Temple",
        "lat": 22.656,
        "lng": 88.357
      },
      {
        "name": "Adyapith",
        "lat": 22.639,
        "lng": 88.375
      }
    ]
  },
  {
    "district": "Cuttack",
    "city": "Cuttack",
    "locations": [
      {
        "name": "Cuttack Fort",
        "lat": 20.46,
        "lng": 85.86
      },
      {
        "name": "Dhabaleswar Island",
        "lat": 20.47,
        "lng": 85.74
      },
      {
        "name": "Barabati Stadium",
        "lat": 20.475,
        "lng": 85.866
      }
    ]
  },
  {
    "district": "Khurda",
    "city": "Bhubaneswar",
    "locations": [
      {
        "name": "Lingaraj Temple",
        "lat": 20.252,
        "lng": 85.834
      },
      {
        "name": "Udayagiri and Khandagiri Caves",
        "lat": 20.27,
        "lng": 85.808
      },
      {
        "name": "Dhauli Shanti Stupa",
        "lat": 20.218,
        "lng": 85.852
      }
    ]
  },
  {
    "district": "Mayurbhanj",
    "city": "Baripada",
    "locations": [
      {
        "name": "Similipal National Park",
        "lat": 21.90,
        "lng": 86.30
      },
      {
        "name": "Lulung",
        "lat": 21.93,
        "lng": 86.42
      },
      {
        "name": "Jashipur",
        "lat": 22.08,
        "lng": 86.07
      }
    ]
  }
];
// Some random names
const names = [
  "Aarav Sharma", "Vivaan Verma", "Aditya Mehta", "Vihaan Gupta", "Arjun Bansal",
  "Sai Reddy", "Reyansh Nair", "Krishna Iyer", "Ishaan Kapoor", "Kabir Joshi",
  "Atharv Malhotra", "Dhruv Saxena", "Rudra Jain", "Kartik Ahuja", "Veer Bajaj",
  "Om Prasad", "Aryan Choudhary", "Ansh Singh", "Rohan Deshmukh", "Yash Dubey",
  "Manav Trivedi", "Laksh Mittal", "Harshad Parekh", "Siddharth Sethi", "Rajiv Bhatia",
  "Nikhil Arora", "Vikram Rao", "Tarun Menon", "Ajay Kulkarni", "Pranav Shankar",
  "Rakesh Yadav", "Suresh Rathi", "Mohan Pillai", "Alok Bhattacharya", "Deepak Dutta",
  "Sanjay Das", "Amit Patil", "Kunal Basu", "Ravi Ghosh", "Naveen Lal",
  "Neha Kapoor", "Ananya Reddy", "Ishita Nair", "Diya Sharma", "Aditi Bansal",
  "Kavya Mehta", "Riya Choudhary", "Sanya Singh", "Meera Iyer", "Nandini Gupta",
  "Priya Verma", "Shreya Joshi", "Simran Ahuja", "Pooja Malhotra", "Avni Saxena",
  "Tanvi Jain", "Muskan Bajaj", "Harshita Prasad", "Sneha Deshmukh", "Ira Dubey",
  "Aarohi Trivedi", "Myra Mittal", "Anika Parekh", "Suhani Sethi", "Navya Bhatia",
  "Charvi Arora", "Kiara Rao", "Pari Menon", "Mira Kulkarni", "Tara Shankar",
  "Ishani Yadav", "Vanya Rathi", "Aadhya Pillai", "Sanvi Bhattacharya", "Mahika Dutta",
  "Aaradhya Das", "Jiya Patil", "Samaira Basu", "Alisha Ghosh", "Ayra Lal",
  "Devika Sharma", "Kritika Verma", "Srishti Mehta", "Radhika Nair", "Bhavya Kapoor",
  "Mannat Gupta", "Chhavi Bansal", "Pallavi Joshi", "Rajshree Saxena", "Shalini Jain",
  "Ayesha Ahuja", "Nikita Malhotra", "Payal Bajaj", "Tripti Prasad", "Komal Deshmukh",
  "Monika Dubey", "Rupali Trivedi", "Poonam Mittal", "Seema Parekh", "Smriti Sethi",
  "Sunita Bhatia", "Rachna Arora", "Divya Rao", "Sonia Menon", "Megha Kulkarni",
  "Shweta Shankar", "Amrita Yadav", "Kiran Rathi", "Anushka Pillai", "Hemlata Bhattacharya",
  "Jyoti Dutta", "Usha Das", "Geeta Patil", "Indira Basu", "Rekha Ghosh",
  "Madhuri Lal", "Vandana Iyer", "Chitra Malhotra", "Padmini Nair", "Sarita Kapoor",
  "Archana Gupta", "Savita Sharma", "Kamini Verma", "Lata Choudhary", "Rajni Ahuja",
  "Farhan Khan", "Imran Sheikh", "Zoya Ansari", "Ayaan Mirza", "Sana Qureshi",
  "Arman Hussain", "Nadia Siddiqui", "Irfan Pathan", "Samina Ali", "Yusuf Khan",
  "Rahila Ahmed", "Tahir Malik", "Hina Rehman", "Feroz Chaudhary", "Nazma Dar",
  "Zara Naqvi", "Sohail Baig", "Ayesha Warsi", "Wasim Qadri", "Rukhsar Khan",
  "Shabana Bano", "Kareem Ansari", "Aftab Mir", "Fatima Rizvi", "Sameer Akhtar"
];


// Default route
app.get("/", (req, res) => {
  const randomDistrict = data[Math.floor(Math.random() * data.length)];
  const randomLocation =
    randomDistrict.locations[Math.floor(Math.random() * randomDistrict.locations.length)];
  const randomName = names[Math.floor(Math.random() * names.length)];

  res.json({
    district: randomDistrict.district,
    city: randomDistrict.city,
    name: randomName,
    exact_location: {
      place: randomLocation.name,
      latitude: randomLocation.lat,
      longitude: randomLocation.lng,
    },
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
