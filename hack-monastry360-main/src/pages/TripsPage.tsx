import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";


// Example trip plans for multiple days
const tripPlans = {
    1: [
        {
            id: "rumtek-pemayangtse",
            title: "Rumtek & Pemayangtse Highlights",
            description: "Visit Rumtek and Pemayangtse monasteries with a guided tour and transport included."
        },
        {
            id: "tashiding-rituals",
            title: "Tashiding Rituals & Heritage",
            description: "Experience the spiritual rituals at Tashiding Monastery and explore its scenic surroundings."
        },
        {
            id: "rumtek-archive",
            title: "Rumtek & Digital Archive Tour",
            description: "Combine a visit to Rumtek Monastery with a guided session in the digital archive of Buddhist manuscripts."
        },
        {
            id: "pemayangtse-tashiding",
            title: "Pemayangtse & Tashiding Day Tour",
            description: "A spiritual day trip covering Pemayangtse and Tashiding monasteries with local lunch."
        },
        {
            id: "heritage-highlights",
            title: "Heritage Highlights Express",
            description: "Quick tour of Rumtek, Pemayangtse, and a local market. Perfect for a single day!"
        }
    ],
    2: [
        {
            id: "sikkim-essentials",
            title: "Sikkim Essentials: 2-Day Circuit",
            description: "Rumtek, Pemayangtse, Tashiding, and a night in a heritage homestay."
        },
        {
            id: "rituals-retreat",
            title: "Rituals & Retreat: 2-Day Monastery Tour",
            description: "Participate in morning rituals at two monasteries and enjoy a guided nature walk."
        },
        {
            id: "north-sikkim-highlights",
            title: "North Sikkim Highlights",
            description: "Lachen, Lachung, and monastery visits with a night in the mountains."
        },
        {
            id: "culture-nature-2d",
            title: "Culture & Nature 2-Day Tour",
            description: "Rumtek, local village experience, and a day at Khecheopalri Lake."
        }
    ],
    3: [
        {
            id: "monastery-immersion",
            title: "3-Day Monastery Immersion",
            description: "Deep dive into Sikkim’s heritage: Rumtek, Pemayangtse, Tashiding, and more. Includes cultural show."
        },
        {
            id: "sacred-sikkim",
            title: "Sacred Sikkim Explorer",
            description: "Three days of spiritual and cultural discovery, including rare manuscript viewing."
        },
        {
            id: "east-west-sikkim",
            title: "East & West Sikkim Explorer",
            description: "Rumtek, Pemayangtse, Yuksom, and Rabdentse ruins with local cuisine."
        },
        {
            id: "festivals-heritage-3d",
            title: "Festivals & Heritage 3-Day Tour",
            description: "Attend a monastery festival, explore archives, and enjoy a folk dance night."
        }
    ],
    4: [
        {
            id: "grand-sikkim-circuit",
            title: "Grand Sikkim Circuit (4 Days)",
            description: "Rumtek, Pemayangtse, Tashiding, Yuksom, Khecheopalri Lake, and more."
        },
        {
            id: "spiritual-retreat-4d",
            title: "Spiritual Retreat: 4-Day Monastery Tour",
            description: "Meditation, rituals, and village stays at four major monasteries."
        },
        {
            id: "nature-culture-4d",
            title: "Nature & Culture 4-Day Experience",
            description: "Monasteries, lakes, local food, and a day with artisans."
        }
    ]
};

export default function TripsPage() {
    return (
        <div className="max-w-4xl mx-auto py-12 px-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-center">Trip Scheduler: Monastery Tours</h1>
                <Link to="/">
                    <Button variant="secondary">Go to Home</Button>
                </Link>
            </div>

            {/* 1-Day Plans */}
            <h2 className="text-2xl font-semibold mb-4 mt-8">1-Day Tours</h2>
            <div className="grid gap-8 md:grid-cols-2">
                {tripPlans[1].map(plan => (
                    <Card key={plan.id} className="hover:scale-105 transition-transform cursor-pointer">
                        <CardHeader>
                            <CardTitle>{plan.title}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link to={`/trips/${plan.id}`}>
                                <Button variant="monastery" className="w-full mt-2">View Details</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* 2-Day Plans */}
            <h2 className="text-2xl font-semibold mb-4 mt-12">2-Day Tours</h2>
            <div className="grid gap-8 md:grid-cols-2">
                {tripPlans[2].map(plan => (
                    <Card key={plan.id} className="hover:scale-105 transition-transform cursor-pointer">
                        <CardHeader>
                            <CardTitle>{plan.title}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link to={`/trips/${plan.id}`}>
                                <Button variant="monastery" className="w-full mt-2">View Details</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* 3-Day Plans */}
            <h2 className="text-2xl font-semibold mb-4 mt-12">3-Day Tours</h2>
            <div className="grid gap-8 md:grid-cols-2">
                {tripPlans[3].map(plan => (
                    <Card key={plan.id} className="hover:scale-105 transition-transform cursor-pointer">
                        <CardHeader>
                            <CardTitle>{plan.title}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link to={`/trips/${plan.id}`}>
                                <Button variant="monastery" className="w-full mt-2">View Details</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* 4-Day Plans */}
            <h2 className="text-2xl font-semibold mb-4 mt-12">4-Day Tours</h2>
            <div className="grid gap-8 md:grid-cols-2">
                {tripPlans[4]?.map(plan => (
                    <Card key={plan.id} className="hover:scale-105 transition-transform cursor-pointer">
                        <CardHeader>
                            <CardTitle>{plan.title}</CardTitle>
                            <CardDescription>{plan.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Link to={`/trips/${plan.id}`}>
                                <Button variant="monastery" className="w-full mt-2">View Details</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
