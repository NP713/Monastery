import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Navigation from '@/components/Navigation';
import { ArrowLeft, Play, Pause, Volume2, VolumeX, Maximize, RotateCcw } from 'lucide-react';
import { monasteries } from '@/data/monasteries';
import rumtekImage from '@/assets/rumtek1.jpg';

const TourPage = () => {
  const [searchParams] = useSearchParams();
  const monasteryId = searchParams.get('monastery') || 'rumtek';
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const monastery = monasteries.find(m => m.id === monasteryId) || monasteries[0];


  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setRotation(prev => (prev + 0.5) % 360);
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {!isFullscreen && <Navigation />}
      <div className={`${isFullscreen ? 'h-screen' : 'container mx-auto px-4 py-8'}`}>
        {/* Monastery Selector Header */}
        {!isFullscreen && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-center mb-4">Explore Other Monasteries</h2>
            <div className="flex flex-wrap justify-center gap-3 mb-6">
              {monasteries.map((m) => (
                <Link
                  key={m.id}
                  to={`/tour?monastery=${m.id}`}
                  className={`px-5 py-2 rounded-xl font-semibold border transition-colors duration-200 text-base flex items-center gap-2
                    ${monastery.id === m.id ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-white shadow' : 'bg-transparent border-monastery-gold text-foreground hover:bg-amber-50'}`}
                >
                  {m.name.replace(' Monastery', '')}
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between mb-8">
              <Button asChild variant="ghost" className="gap-2">
                <Link to={`/detail/${monastery.id}`}>
                  <ArrowLeft className="h-4 w-4" />
                  Back to Details
                </Link>
              </Button>
              <div className="text-center">
                <h1 className="text-3xl font-bold text-foreground">{monastery.name}</h1>
                <p className="text-monastery-gold font-medium">Virtual 360° Experience</p>
              </div>
              <div className="w-24" /> {/* Spacer for centering */}
            </div>
            {/* Tour Plan Suggestion Section */}
            <section className="py-8 px-2 mb-8">
              <div className="max-w-2xl mx-auto text-center">
                <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">Plan Your Monastery Tour</h3>
                <p className="text-muted-foreground mb-4">Enter your available days and get curated tour packages with direct booking links.</p>
                <TourPlanSuggester />
              </div>
            </section>
          </div>
        )}


        {/* 360° Viewer */}
        <Card className={`overflow-hidden card-shadow ${isFullscreen ? 'h-full rounded-none' : ''}`}>
          <CardContent className="p-0">
            <div className={`relative ${isFullscreen ? 'h-full' : 'h-[70vh]'} bg-gradient-to-b from-monastery-stone to-background overflow-hidden`}>
              {/* Panorama Container */}
              <div
                className="absolute inset-0 bg-cover bg-center monastery-transition"
                style={{
                  backgroundImage: `url(${rumtekImage})`,
                  backgroundPosition: `${rotation * -2}px center`,
                  backgroundSize: '400% 100%'
                }}
              />

              {/* Overlay with interactive elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-background/20" />

              {/* Navigation dots (simulated hotspots) */}
              <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
                <div className="w-4 h-4 bg-monastery-gold rounded-full border-2 border-white cursor-pointer hover:scale-125 monastery-transition animate-pulse" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Main Prayer Hall
                </div>
              </div>

              <div className="absolute top-1/3 right-1/3 transform -translate-y-1/2">
                <div className="w-4 h-4 bg-monastery-gold rounded-full border-2 border-white cursor-pointer hover:scale-125 monastery-transition animate-pulse" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Golden Buddha
                </div>
              </div>

              {/* Control Panel */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-black/80 backdrop-blur-sm rounded-full px-6 py-3 flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:bg-white/20"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setRotation(0)}
                    className="text-white hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleFullscreen}
                    className="text-white hover:bg-white/20"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Narration Panel */}
              {!isFullscreen && (
                <div className="absolute top-6 left-6 right-6">
                  <Card className="bg-black/60 backdrop-blur-sm border-0 text-white">
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">Explore the Sacred Halls</h3>
                      <p className="text-sm text-white/90">
                        Welcome to the virtual tour of {monastery.name}. Use the controls below to navigate
                        and explore this magnificent monastery. Click on the golden hotspots to learn about
                        specific areas and artifacts.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* 360° Viewer */}
        <Card className={`overflow-hidden card-shadow ${isFullscreen ? 'h-full rounded-none' : ''}`}>
          <CardContent className="p-0">
            <div className={`relative ${isFullscreen ? 'h-full' : 'h-[70vh]'} bg-gradient-to-b from-monastery-stone to-background overflow-hidden`}>
              {/* Panorama Container */}
              <div
                className="absolute inset-0 bg-cover bg-center monastery-transition"
                style={{
                  backgroundImage: `url(${rumtekImage})`,
                  backgroundPosition: `${rotation * -2}px center`,
                  backgroundSize: '400% 100%'
                }}
              />

              {/* Overlay with interactive elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-background/20" />

              {/* Navigation dots (simulated hotspots) */}
              <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
                <div className="w-4 h-4 bg-monastery-gold rounded-full border-2 border-white cursor-pointer hover:scale-125 monastery-transition animate-pulse" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Main Prayer Hall
                </div>
              </div>

              <div className="absolute top-1/3 right-1/3 transform -translate-y-1/2">
                <div className="w-4 h-4 bg-monastery-gold rounded-full border-2 border-white cursor-pointer hover:scale-125 monastery-transition animate-pulse" />
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                  Golden Buddha
                </div>
              </div>

              {/* Control Panel */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
                <div className="bg-black/80 backdrop-blur-sm rounded-full px-6 py-3 flex items-center space-x-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-white hover:bg-white/20"
                  >
                    {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:bg-white/20"
                  >
                    {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setRotation(0)}
                    className="text-white hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleFullscreen}
                    className="text-white hover:bg-white/20"
                  >
                    <Maximize className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Narration Panel */}
              {!isFullscreen && (
                <div className="absolute top-6 left-6 right-6">
                  <Card className="bg-black/60 backdrop-blur-sm border-0 text-white">
                    <CardContent className="p-4">
                      <h3 className="font-semibold mb-2">Explore the Sacred Halls</h3>
                      <p className="text-sm text-white/90">
                        Welcome to the virtual tour of {monastery.name}. Use the controls below to navigate
                        and explore this magnificent monastery. Click on the golden hotspots to learn about
                        specific areas and artifacts.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Tour Information */}
        {!isFullscreen && (
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Card className="card-shadow">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Interactive Experience</h3>
                <p className="text-sm text-muted-foreground">
                  Click and drag to explore, or use the auto-rotation feature to take a guided tour.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Audio Guide</h3>
                <p className="text-sm text-muted-foreground">
                  Listen to detailed narrations about the monastery's history and significance.
                </p>
              </CardContent>
            </Card>

            <Card className="card-shadow">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-2">Sacred Artifacts</h3>
                <p className="text-sm text-muted-foreground">
                  Discover ancient statues, thangkas, and ritual objects through interactive hotspots.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Quick Navigation */}
        {!isFullscreen && (
          <div className="mt-8 text-center">
            <h3 className="text-xl font-semibold mb-4">Explore Other Monasteries</h3>
            <div className="flex justify-center space-x-4">
              {monasteries.map((m) => (
                <Button
                  key={m.id}
                  asChild
                  variant={m.id === monastery.id ? 'monastery' : 'outline'}
                  size="sm"
                >
                  <Link to={`/tour?monastery=${m.id}`}>
                    {m.name.split(' ')[0]}
                  </Link>
                </Button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>

  );
};

export default TourPage;

// TourPlanSuggester component for tour packages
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