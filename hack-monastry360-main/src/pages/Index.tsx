import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import { MapPin } from "lucide-react";
import { monasteries } from "@/data/monasteries";
import heroImage from "@/assets/hero-monastery.jpg";
import rumtekImage from "@/assets/rumtek1.jpg";
import pemayangtseImage from "@/assets/pemayangtse1.jpg";
import { useState } from "react";

function TourPlanSuggester() {
  const tourPackages = [
    {
      days: 1,
      title: "1-Day Monastery Highlights",
      description: "Visit Rumtek and Pemayangtse in a single day with guided transport.",
      link: "https://www.makemytrip.com/tour-packages/india/sikkim.html"
    },
    {
      days: 2,
      title: "2-Day Spiritual Getaway",
      description: "Explore Rumtek, Pemayangtse, and Tashiding with overnight stay.",
      link: "https://www.yatra.com/india-tour-packages/holidays-in-sikkim"
    },
    {
      days: 3,
      title: "3-Day Monastery Immersion",
      description: "Deep dive into Sikkim’s heritage: Rumtek, Pemayangtse, Tashiding, and more.",
      link: "https://www.thomascook.in/holidays/india-tour-packages/sikkim"
    },
    {
      days: 5,
      title: "5-Day Complete Monastery Circuit",
      description: "Comprehensive tour covering all major monasteries and cultural sites.",
      link: "https://www.booking.com/tour/sikkim"
    }
  ];
  const [days, setDays] = useState(1);
  const [showResults, setShowResults] = useState(false);

  const filtered = tourPackages.filter(pkg => days >= pkg.days);

  return (
    <div className="bg-card rounded-xl shadow p-6 max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
        <label htmlFor="days" className="font-medium text-lg">Number of Days:</label>
        <input
          id="days"
          type="number"
          min={1}
          max={10}
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="border rounded px-3 py-2 w-24 text-center focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <Button onClick={() => setShowResults(true)} className="ml-2 px-6 py-2 font-semibold">Suggest Plans</Button>
      </div>
      {showResults && (
        <div className="space-y-4">
          {filtered.length === 0 && (
            <div className="text-muted-foreground">No packages found for the selected days. Try increasing the number.</div>
          )}
          {filtered.map(pkg => (
            <div key={pkg.title} className="border rounded-lg p-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-background">
              <div className="text-left">
                <div className="font-bold text-lg text-foreground mb-1">{pkg.title}</div>
                <div className="text-muted-foreground mb-2">{pkg.description}</div>
              </div>
              <a
                href={pkg.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-amber-500 to-orange-400 text-white px-5 py-2 rounded-lg font-semibold shadow hover:scale-105 transition"
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Main Index Component
const Index = () => {
  const featuredMonasteries = monasteries.slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center overflow-visible pt-8 pb-8">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{ backgroundImage: `url(${heroImage})`, filter: "none" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/30 to-background/70" />
        <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-8">
          <div className="flex justify-center mb-6">
            <Button
              asChild
              variant="secondary"
              size="sm"
              className="px-6 py-2 text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Link to="/map" className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                <span>Explore Monasteries</span>
              </Link>
            </Button>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-extrabold text-foreground mb-4 tracking-tight break-words">
            <span className="bg-gradient-to-r from-amber-600 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Monastery
            </span>
            <span className="text-foreground">360</span>
          </h1>
          <div className="mb-8 space-y-2">
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground/90 tracking-wide">
              Digital Heritage of Sikkim
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-orange-500 mx-auto rounded-full"></div>
          </div>
          <div className="mb-8 max-w-3xl mx-auto">
            <p className="text-lg md:text-xl lg:text-2xl text-foreground/80 leading-relaxed font-medium">
              Explore the sacred monasteries of Sikkim through immersive 360° experiences, interactive maps, and rich cultural heritage preserved for future generations.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
            <Button
              asChild
              variant="monastery"
              size="lg"
              className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/tour" className="flex items-center gap-2">
                <span>Start Virtual Tour</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h.01M19 10a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </Link>
            </Button>
            <Button
              asChild
              variant="heritage"
              size="lg"
              className="px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <Link to="/map" className="flex items-center gap-2">
                <span>Explore Map</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>



      {/* Featured Monasteries */}
      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Sacred Sites</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Discover the most significant monasteries that have shaped Sikkim's spiritual landscape for centuries.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="hover:scale-105 border-0 bg-card/80 backdrop-blur-sm shadow-lg">
              <div className="relative h-64 overflow-hidden rounded-t-lg">
                <img src={rumtekImage} alt="Rumtek Monastery" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold">Rumtek Monastery</CardTitle>
                <CardDescription className="text-amber-500 font-medium">The Dharma Chakra Centre</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{featuredMonasteries[0]?.short}</p>
                <Button asChild variant="secondary" className="w-full">
                  <Link to={`/detail/${featuredMonasteries[0]?.id}`}>Explore Details</Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:scale-105 border-0 bg-card/80 backdrop-blur-sm shadow-lg">
              <div className="relative h-64 overflow-hidden rounded-t-lg">
                <img src={pemayangtseImage} alt="Pemayangtse Monastery" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle className="text-xl font-bold">Pemayangtse Monastery</CardTitle>
                <CardDescription className="text-amber-500 font-medium">Perfect Sublime Lotus</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">{featuredMonasteries[1]?.short}</p>
                <Button asChild variant="secondary" className="w-full">
                  <Link to={`/detail/${featuredMonasteries[1]?.id}`}>Explore Details</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Access */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="hover:scale-105 border-0 bg-card/80 backdrop-blur-sm shadow-lg transition-transform">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Virtual Tour</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Start your immersive 360° journey through Sikkim’s monasteries.</p>
              <Button asChild variant="monastery" className="w-full">
                <Link to="/tour">Start Tour</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="hover:scale-105 border-0 bg-card/80 backdrop-blur-sm shadow-lg transition-transform">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Events</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Check upcoming monastery festivals and events in Sikkim.</p>
              <Button asChild variant="heritage" className="w-full">
                <Link to="/calendar">View Events</Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="hover:scale-105 border-0 bg-card/80 backdrop-blur-sm shadow-lg transition-transform">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Archive</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">Explore rare manuscripts, thangkas, and artifacts in our digital archive.</p>
              <Button asChild variant="secondary" className="w-full">
                <Link to="/archive">Browse Archive</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">
            Preserving Heritage for Future Generations
          </h3>
          <p className="text-secondary-foreground/80 mb-6 max-w-2xl mx-auto">
            Monastery360 is dedicated to documenting and sharing the rich Buddhist heritage of Sikkim through cutting-edge digital preservation technologies.
          </p>
          <div className="flex justify-center space-x-8">
            <Link
              to="/about"
              className="text-sm hover:text-amber-400 transition"
            >
              About the Project
            </Link>
            <span className="text-secondary-foreground/60">•</span>
            <span className="text-sm text-secondary-foreground/80">
              Digital Heritage Initiative 2024
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;