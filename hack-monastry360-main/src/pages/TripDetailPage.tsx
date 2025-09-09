import { useParams, Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import rumtekImg from "@/assets/rumtek1.jpg";
import pemayangtseImg from "@/assets/pemayangtse1.jpg";
import tashidingImg from "@/assets/tashiding1.jpg";
import muralImg from "@/assets/mural1.jpg";
import ritualImg from "@/assets/ritual1.jpg";
import statueImg from "@/assets/statue1.jpg";
import thangkaImg from "@/assets/thangka1.jpg";
import textImg from "@/assets/text1.jpg";
import heroImg from "@/assets/hero-monastery.jpg";

const tripPlans = [
    // 1-Day
    {
        id: "rumtek-pemayangtse",
        title: "Rumtek & Pemayangtse Highlights",
        description: "Visit Rumtek and Pemayangtse monasteries with a guided tour and transport included.",
        details: "Start your day at Rumtek Monastery, the seat of the Karmapa, and then travel to Pemayangtse, known for its sublime lotus architecture. Includes lunch and a local guide.",
        link: "https://www.makemytrip.com/tour-packages/india/sikkim.html",
        provider: "MakeMyTrip",
        highlights: [
            "Guided tour of Rumtek Monastery",
            "Explore Pemayangtse's unique architecture",
            "Lunch at a scenic spot",
            "Transport and local guide included"
        ],
        images: [rumtekImg, pemayangtseImg, muralImg],
        schedule: [
            { time: "8:00 AM", activity: "Pickup from hotel, drive to Rumtek Monastery" },
            { time: "9:00 AM", activity: "Guided tour of Rumtek Monastery" },
            { time: "11:00 AM", activity: "Depart for Pemayangtse" },
            { time: "1:00 PM", activity: "Lunch at local restaurant near Pemayangtse" },
            { time: "2:00 PM", activity: "Tour Pemayangtse Monastery and surroundings" },
            { time: "4:00 PM", activity: "Tea & snacks at a scenic viewpoint" },
            { time: "5:00 PM", activity: "Return to hotel" }
        ],
        meals: "Lunch and afternoon tea included. Local Sikkimese cuisine.",
        stay: "No overnight stay. Return to your hotel in Gangtok."
    },
    {
        id: "tashiding-rituals",
        title: "Tashiding Rituals & Heritage",
        description: "Experience the spiritual rituals at Tashiding Monastery and explore its scenic surroundings.",
        details: "Morning drive to Tashiding, participate in a traditional prayer ceremony, and enjoy a riverside picnic. Includes transport and all entry fees.",
        link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim",
        provider: "Yatra",
        highlights: [
            "Participate in Tashiding's morning rituals",
            "Riverside picnic lunch",
            "Scenic drive through Sikkim",
            "All entry fees included"
        ],
        images: [tashidingImg, ritualImg, statueImg],
        schedule: [
            { time: "7:30 AM", activity: "Pickup and drive to Tashiding" },
            { time: "9:00 AM", activity: "Attend morning rituals at Tashiding Monastery" },
            { time: "11:00 AM", activity: "Guided walk around the monastery grounds" },
            { time: "12:30 PM", activity: "Riverside picnic lunch" },
            { time: "2:00 PM", activity: "Free time for meditation or photography" },
            { time: "3:30 PM", activity: "Return drive to Gangtok" }
        ],
        meals: "Picnic lunch by the river. Vegetarian options available.",
        stay: "No overnight stay. Return to your hotel in Gangtok."
    },
    {
        id: "rumtek-archive",
        title: "Rumtek & Digital Archive Tour",
        description: "Combine a visit to Rumtek Monastery with a guided session in the digital archive of Buddhist manuscripts.",
        details: "Tour Rumtek in the morning, then visit the digital archive center to view rare manuscripts and thangkas. Includes expert guide and refreshments.",
        link: "https://www.thomascook.in/holidays/india-tour-packages/sikkim",
        provider: "Thomas Cook",
        highlights: [
            "Morning at Rumtek Monastery",
            "Exclusive access to digital archive",
            "View rare manuscripts and thangkas",
            "Expert guide and refreshments"
        ],
        images: [rumtekImg, thangkaImg, textImg],
        schedule: [
            { time: "8:30 AM", activity: "Pickup and drive to Rumtek Monastery" },
            { time: "9:30 AM", activity: "Tour Rumtek Monastery" },
            { time: "11:00 AM", activity: "Visit digital archive center" },
            { time: "12:30 PM", activity: "View rare manuscripts and thangkas" },
            { time: "1:30 PM", activity: "Light refreshments and Q&A with expert" },
            { time: "2:30 PM", activity: "Return to hotel" }
        ],
        meals: "Light refreshments at the archive center.",
        stay: "No overnight stay. Return to your hotel in Gangtok."
    },
    {
        id: "pemayangtse-tashiding",
        title: "Pemayangtse & Tashiding Day Tour",
        description: "A spiritual day trip covering Pemayangtse and Tashiding monasteries with local lunch.",
        details: "Begin at Pemayangtse, then continue to Tashiding for a riverside lunch and a guided meditation session. Includes all transfers and meals.",
        link: "https://www.trivago.in/en-IN/lm?themeId=1&search=monastery+sikkim",
        provider: "Trivago",
        highlights: [
            "Start at Pemayangtse Monastery",
            "Riverside lunch at Tashiding",
            "Guided meditation session",
            "All transfers and meals included"
        ],
        images: [pemayangtseImg, tashidingImg, ritualImg],
        schedule: [
            { time: "8:00 AM", activity: "Pickup and drive to Pemayangtse" },
            { time: "10:00 AM", activity: "Tour Pemayangtse Monastery" },
            { time: "12:00 PM", activity: "Depart for Tashiding" },
            { time: "1:00 PM", activity: "Riverside lunch at Tashiding" },
            { time: "2:00 PM", activity: "Guided meditation session" },
            { time: "3:30 PM", activity: "Return to hotel" }
        ],
        meals: "Lunch by the river. Includes local specialties.",
        stay: "No overnight stay. Return to your hotel in Gangtok."
    },
    {
        id: "heritage-highlights",
        title: "Heritage Highlights Express",
        description: "Quick tour of Rumtek, Pemayangtse, and a local market. Perfect for a single day!",
        details: "Morning at Rumtek, lunch at a local eatery, afternoon at Pemayangtse, and a quick stop at a traditional market. Includes guide and snacks.",
        link: "https://www.booking.com/tour/sikkim",
        provider: "Booking.com",
        highlights: [
            "Morning at Rumtek Monastery",
            "Lunch at a local eatery",
            "Afternoon at Pemayangtse",
            "Visit a traditional market"
        ],
        images: [rumtekImg, pemayangtseImg, muralImg],
        schedule: [
            { time: "8:30 AM", activity: "Pickup and drive to Rumtek" },
            { time: "9:30 AM", activity: "Tour Rumtek Monastery" },
            { time: "11:30 AM", activity: "Drive to Pemayangtse" },
            { time: "1:00 PM", activity: "Lunch at a local eatery" },
            { time: "2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "3:30 PM", activity: "Visit a traditional market" },
            { time: "5:00 PM", activity: "Return to hotel" }
        ],
        meals: "Lunch at a local eatery. Try Sikkimese momos!",
        stay: "No overnight stay. Return to your hotel in Gangtok."
    },
    // 2-Day
    {
        id: "north-sikkim-highlights",
        title: "North Sikkim Highlights",
        description: "Lachen, Lachung, and monastery visits with a night in the mountains.",
        details: "Day 1: Scenic drive to Lachen, visit local monastery, and enjoy mountain views. Overnight in Lachen. Day 2: Explore Lachung, visit monastery and waterfalls, return to Gangtok.",
        link: "https://www.makemytrip.com/tour-packages/india/sikkim.html",
        provider: "MakeMyTrip",
        highlights: [
            "Visit Lachen and Lachung monasteries",
            "Stay in a mountain guesthouse",
            "See waterfalls and alpine scenery",
            "All meals and transfers included"
        ],
        images: [statueImg, heroImg],
        schedule: [
            { time: "Day 1 - 7:00 AM", activity: "Pickup and drive to Lachen" },
            { time: "Day 1 - 12:00 PM", activity: "Lunch en route, visit Lachen Monastery" },
            { time: "Day 1 - 3:00 PM", activity: "Explore Lachen village and mountain views" },
            { time: "Day 1 - 7:00 PM", activity: "Dinner and overnight in Lachen" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast, drive to Lachung" },
            { time: "Day 2 - 10:00 AM", activity: "Visit Lachung Monastery and waterfalls" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch in Lachung" },
            { time: "Day 2 - 3:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Mountain guesthouse cuisine.",
        stay: "1 night in a guesthouse in Lachen."
    },
    {
        id: "culture-nature-2d",
        title: "Culture & Nature 2-Day Tour",
        description: "Rumtek, local village experience, and a day at Khecheopalri Lake.",
        details: "Day 1: Rumtek Monastery and immersive village experience. Day 2: Visit Khecheopalri Lake, nature walk, and return to Gangtok.",
        link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim",
        provider: "Yatra",
        highlights: [
            "Rumtek Monastery tour",
            "Village homestay and local food",
            "Khecheopalri Lake nature walk",
            "All transfers and meals included"
        ],
        images: [rumtekImg, muralImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 11:00 AM", activity: "Village experience: cooking, crafts, and lunch" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at village homestay, dinner" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at homestay" },
            { time: "Day 2 - 10:00 AM", activity: "Drive to Khecheopalri Lake" },
            { time: "Day 2 - 11:00 AM", activity: "Nature walk and lakeside picnic" },
            { time: "Day 2 - 2:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Village specialties and picnic lunch.",
        stay: "1 night in a village homestay."
    },
    // 3-Day
    {
        id: "east-west-sikkim",
        title: "East & West Sikkim Explorer",
        description: "Rumtek, Pemayangtse, Yuksom, and Rabdentse ruins with local cuisine.",
        details: "Day 1: Rumtek and Pemayangtse. Day 2: Yuksom and Rabdentse ruins. Day 3: Local food tour and return to Gangtok.",
        link: "https://www.thomascook.in/holidays/india-tour-packages/sikkim",
        provider: "Thomas Cook",
        highlights: [
            "Rumtek and Pemayangtse monasteries",
            "Explore Yuksom and Rabdentse ruins",
            "Local food tour",
            "All meals and transfers included"
        ],
        images: [rumtekImg, pemayangtseImg, heroImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 12:00 PM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 9:00 AM", activity: "Drive to Yuksom" },
            { time: "Day 2 - 10:30 AM", activity: "Explore Yuksom and Rabdentse ruins" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch at local restaurant" },
            { time: "Day 2 - 3:00 PM", activity: "Return to hotel" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Local food tour and shopping" },
            { time: "Day 3 - 1:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Local Sikkimese and continental options.",
        stay: "2 nights at a hotel in Pelling."
    },
    {
        id: "festivals-heritage-3d",
        title: "Festivals & Heritage 3-Day Tour",
        description: "Attend a monastery festival, explore archives, and enjoy a folk dance night.",
        details: "Day 1: Attend a monastery festival. Day 2: Archive and museum visits. Day 3: Folk dance night and return to Gangtok.",
        link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim",
        provider: "Yatra",
        highlights: [
            "Attend a monastery festival",
            "Explore archives and museums",
            "Folk dance night",
            "All meals and transfers included"
        ],
        images: [ritualImg, thangkaImg, textImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to festival site" },
            { time: "Day 1 - 9:00 AM", activity: "Attend monastery festival" },
            { time: "Day 1 - 1:00 PM", activity: "Lunch at festival grounds" },
            { time: "Day 1 - 3:00 PM", activity: "Explore local market" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 10:00 AM", activity: "Visit archives and museums" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch at local restaurant" },
            { time: "Day 2 - 3:00 PM", activity: "Free time for sightseeing" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Folk dance night and farewell" },
            { time: "Day 3 - 1:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Festival and local cuisine.",
        stay: "2 nights at a hotel near the festival site."
    },
    // 4-Day
    {
        id: "grand-sikkim-circuit",
        title: "Grand Sikkim Circuit (4 Days)",
        description: "Rumtek, Pemayangtse, Tashiding, Yuksom, Khecheopalri Lake, and more.",
        details: "Day 1: Rumtek and Pemayangtse. Day 2: Tashiding and Yuksom. Day 3: Khecheopalri Lake and village visit. Day 4: Local food tour and return to Gangtok.",
        link: "https://www.thomascook.in/holidays/india-tour-packages/sikkim",
        provider: "Thomas Cook",
        highlights: [
            "Rumtek, Pemayangtse, Tashiding, Yuksom, Khecheopalri Lake",
            "Village and food experiences",
            "All meals, guides, and transfers included"
        ],
        images: [rumtekImg, pemayangtseImg, tashidingImg, heroImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 12:00 PM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 9:00 AM", activity: "Drive to Tashiding" },
            { time: "Day 2 - 10:30 AM", activity: "Tour Tashiding Monastery" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch and drive to Yuksom" },
            { time: "Day 2 - 3:00 PM", activity: "Explore Yuksom village" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Visit Khecheopalri Lake" },
            { time: "Day 3 - 1:00 PM", activity: "Village lunch and walk" },
            { time: "Day 3 - 3:00 PM", activity: "Return to hotel" },
            { time: "Day 4 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 4 - 10:00 AM", activity: "Local food tour and shopping" },
            { time: "Day 4 - 1:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Local and continental options.",
        stay: "3 nights at a hotel in Pelling."
    },
    {
        id: "spiritual-retreat-4d",
        title: "Spiritual Retreat: 4-Day Monastery Tour",
        description: "Meditation, rituals, and village stays at four major monasteries.",
        details: "Day 1: Meditation at Rumtek. Day 2: Rituals at Pemayangtse. Day 3: Village stay near Tashiding. Day 4: Farewell and return to Gangtok.",
        link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim",
        provider: "Yatra",
        highlights: [
            "Meditation and rituals at four monasteries",
            "Village homestay experience",
            "All meals, guides, and transfers included"
        ],
        images: [rumtekImg, pemayangtseImg, tashidingImg, ritualImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Meditation at Rumtek Monastery" },
            { time: "Day 1 - 12:00 PM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Rituals at Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at village homestay" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at homestay" },
            { time: "Day 2 - 9:00 AM", activity: "Village walk and local crafts" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch and free time" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at homestay" },
            { time: "Day 3 - 10:00 AM", activity: "Visit Tashiding Monastery" },
            { time: "Day 3 - 1:00 PM", activity: "Lunch and meditation" },
            { time: "Day 3 - 3:00 PM", activity: "Return to homestay" },
            { time: "Day 4 - 8:00 AM", activity: "Breakfast at homestay" },
            { time: "Day 4 - 10:00 AM", activity: "Farewell ceremony and return to Gangtok" }
        ],
        meals: "All meals included. Village specialties and monastery food.",
        stay: "3 nights in village homestays and monastery guesthouses."
    },
    {
        id: "nature-culture-4d",
        title: "Nature & Culture 4-Day Experience",
        description: "Monasteries, lakes, local food, and a day with artisans.",
        details: "Day 1: Rumtek and Pemayangtse. Day 2: Khecheopalri Lake and artisan village. Day 3: Tashiding and local food tour. Day 4: Return to Gangtok.",
        link: "https://www.booking.com/tour/sikkim",
        provider: "Booking.com",
        highlights: [
            "Monasteries, lakes, and artisan village",
            "Local food and culture",
            "All meals, guides, and transfers included"
        ],
        images: [rumtekImg, pemayangtseImg, thangkaImg, textImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 12:00 PM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 10:00 AM", activity: "Visit Khecheopalri Lake" },
            { time: "Day 2 - 1:00 PM", activity: "Lunch and artisan village tour" },
            { time: "Day 2 - 3:00 PM", activity: "Return to hotel" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Tour Tashiding Monastery" },
            { time: "Day 3 - 1:00 PM", activity: "Local food tour and lunch" },
            { time: "Day 3 - 3:00 PM", activity: "Free time for shopping" },
            { time: "Day 4 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 4 - 10:00 AM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Local food and artisan snacks.",
        stay: "3 nights at a hotel in Pelling."
    },
    {
        id: "sikkim-essentials",
        title: "Sikkim Essentials: 2-Day Circuit",
        description: "Rumtek, Pemayangtse, Tashiding, and a night in a heritage homestay.",
        details: "Day 1: Rumtek and Pemayangtse with local lunch. Overnight in a heritage homestay. Day 2: Tashiding and a nature walk. Includes all meals and transfers.",
        link: "https://www.makemytrip.com/tour-packages/india/sikkim.html",
        provider: "MakeMyTrip",
        highlights: [
            "Rumtek, Pemayangtse, and Tashiding in 2 days",
            "Night in a heritage homestay",
            "Nature walk and all meals included"
        ],
        images: [rumtekImg, pemayangtseImg, tashidingImg, statueImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 11:00 AM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 1:00 PM", activity: "Lunch at Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at heritage homestay" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at homestay" },
            { time: "Day 2 - 9:00 AM", activity: "Drive to Tashiding" },
            { time: "Day 2 - 10:30 AM", activity: "Tour Tashiding Monastery" },
            { time: "Day 2 - 12:30 PM", activity: "Nature walk and lunch" },
            { time: "Day 2 - 3:00 PM", activity: "Return to Gangtok" }
        ],
        meals: "All meals included. Homestay breakfast, local lunches, and dinner.",
        stay: "1 night at a heritage homestay near Pemayangtse."
    },
    {
        id: "rituals-retreat",
        title: "Rituals & Retreat: 2-Day Monastery Tour",
        description: "Participate in morning rituals at two monasteries and enjoy a guided nature walk.",
        details: "Day 1: Morning rituals at Rumtek, afternoon at Pemayangtse. Day 2: Guided walk and meditation at Tashiding. Includes all meals and yoga session.",
        link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim",
        provider: "Yatra",
        highlights: [
            "Morning rituals at Rumtek",
            "Yoga and meditation session",
            "Guided walk at Tashiding",
            "All meals included"
        ],
        images: [rumtekImg, tashidingImg, ritualImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Participate in morning rituals at Rumtek" },
            { time: "Day 1 - 11:00 AM", activity: "Yoga and meditation session" },
            { time: "Day 1 - 1:00 PM", activity: "Lunch at local restaurant" },
            { time: "Day 1 - 2:30 PM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 4:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 9:00 AM", activity: "Guided walk at Tashiding" },
            { time: "Day 2 - 12:00 PM", activity: "Lunch and return to Gangtok" }
        ],
        meals: "All meals included. Vegetarian and non-veg options.",
        stay: "1 night at a hotel near Pemayangtse."
    },
    // 3-Day
    {
        id: "monastery-immersion",
        title: "3-Day Monastery Immersion",
        description: "Deep dive into Sikkim’s heritage: Rumtek, Pemayangtse, Tashiding, and more. Includes cultural show.",
        details: "Day 1: Rumtek and Pemayangtse. Day 2: Tashiding and local village visit. Day 3: Cultural show and digital archive tour. All meals, guides, and tickets included.",
        link: "https://www.thomascook.in/holidays/india-tour-packages/sikkim",
        provider: "Thomas Cook",
        highlights: [
            "Rumtek, Pemayangtse, Tashiding, and more",
            "Cultural show and digital archive tour",
            "All meals, guides, and tickets included"
        ],
        images: [rumtekImg, pemayangtseImg, tashidingImg, thangkaImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Tour Rumtek Monastery" },
            { time: "Day 1 - 11:00 AM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 1:00 PM", activity: "Lunch at Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 9:00 AM", activity: "Drive to Tashiding" },
            { time: "Day 2 - 10:30 AM", activity: "Tour Tashiding Monastery" },
            { time: "Day 2 - 12:30 PM", activity: "Village visit and lunch" },
            { time: "Day 2 - 3:00 PM", activity: "Return to hotel" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Cultural show and digital archive tour" },
            { time: "Day 3 - 1:00 PM", activity: "Lunch and departure" }
        ],
        meals: "All meals included. Local and continental options.",
        stay: "2 nights at a hotel near Pemayangtse."
    },
    {
        id: "sacred-sikkim",
        title: "Sacred Sikkim Explorer",
        description: "Three days of spiritual and cultural discovery, including rare manuscript viewing.",
        details: "Day 1: Rumtek and meditation. Day 2: Pemayangtse and Tashiding. Day 3: Archive visit and farewell dinner. Includes all meals, guides, and transfers.",
        link: "https://www.booking.com/tour/sikkim",
        provider: "Booking.com",
        highlights: [
            "Meditation at Rumtek",
            "Archive visit and farewell dinner",
            "All meals, guides, and transfers"
        ],
        images: [rumtekImg, pemayangtseImg, tashidingImg, textImg],
        schedule: [
            { time: "Day 1 - 8:00 AM", activity: "Pickup and drive to Rumtek" },
            { time: "Day 1 - 9:00 AM", activity: "Meditation at Rumtek Monastery" },
            { time: "Day 1 - 11:00 AM", activity: "Drive to Pemayangtse" },
            { time: "Day 1 - 1:00 PM", activity: "Lunch at Pemayangtse" },
            { time: "Day 1 - 2:00 PM", activity: "Tour Pemayangtse Monastery" },
            { time: "Day 1 - 5:00 PM", activity: "Check-in at hotel" },
            { time: "Day 2 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 2 - 9:00 AM", activity: "Tour Tashiding Monastery" },
            { time: "Day 2 - 12:00 PM", activity: "Lunch and archive visit" },
            { time: "Day 2 - 3:00 PM", activity: "Free time for exploration" },
            { time: "Day 3 - 8:00 AM", activity: "Breakfast at hotel" },
            { time: "Day 3 - 10:00 AM", activity: "Farewell dinner and departure" }
        ],
        meals: "All meals included. Special farewell dinner on last night.",
        stay: "2 nights at a hotel near Pemayangtse."
    }
];

export default function TripDetailPage() {
    const { id } = useParams<{ id: string }>();
    const plan = tripPlans.find(p => p.id === id);

    if (!plan) {
        return (
            <div className="max-w-2xl mx-auto py-12 px-4 text-center">
                <h1 className="text-2xl font-bold mb-4">Trip Not Found</h1>
                <Link to="/trips">
                    <Button variant="secondary">Back to Trip Scheduler</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <Card className="shadow-2xl border-0">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-4 justify-center">
                        <CardHeader>
                            <CardTitle className="text-3xl mb-2">{plan.title}</CardTitle>
                            <CardDescription className="text-lg mb-2">{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="mb-4 text-foreground/90 text-base font-medium">
                                {plan.details}
                            </div>
                            <ul className="mb-6 list-disc pl-5 text-foreground/80">
                                {plan.highlights?.map((h, i) => (
                                    <li key={i}>{h}</li>
                                ))}
                            </ul>
                            <div className="mb-6">
                                <h3 className="font-bold text-lg mb-2">Schedule</h3>
                                <ul className="list-none pl-0 text-foreground/90">
                                    {plan.schedule?.map((item, i) => (
                                        <li key={i} className="mb-1 flex items-start">
                                            <span className="font-semibold w-32 inline-block">{item.time}</span>
                                            <span>{item.activity}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="mb-2"><span className="font-semibold">Meals:</span> {plan.meals}</div>
                            <div className="mb-4"><span className="font-semibold">Stay:</span> {plan.stay}</div>
                            <a
                                href={plan.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block mb-4"
                            >
                                <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-400 text-white font-semibold shadow hover:scale-105 transition">
                                    Book Now on {plan.provider}
                                </Button>
                            </a>
                            <Link to="/trips">
                                <Button variant="secondary" className="w-full">Back to Trip Scheduler</Button>
                            </Link>
                        </CardContent>
                    </div>
                    <div className="flex flex-col gap-4 items-center justify-center">
                        {plan.images?.map((img, i) => (
                            <img
                                key={i}
                                src={img}
                                alt={plan.title + " image " + (i + 1)}
                                className="rounded-xl shadow-lg object-cover w-full max-h-64 border"
                                style={{ maxWidth: 400 }}
                            />
                        ))}
                    </div>
                </div>
            </Card>
        </div>
    );
}
