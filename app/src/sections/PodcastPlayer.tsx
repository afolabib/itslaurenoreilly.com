import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { useState } from 'react';

const PodcastPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentEpisode, setCurrentEpisode] = useState(0);

  const episodes = [
    {
      title: "Sleep Secrets with Tom Coleman",
      guest: "Tom Coleman - Sleep Coach",
      duration: "45:32",
      image: "/podcast-artwork.jpg"
    },
    {
      title: "Women's Health & Hormones",
      guest: "Emer O'Driscoll - Dietitian",
      duration: "52:18",
      image: "/podcast-artwork.jpg"
    },
    {
      title: "The Power of Breathwork",
      guest: "Niall O'Murchu - Practitioner",
      duration: "38:45",
      image: "/podcast-artwork.jpg"
    }
  ];

  return (
    <div className="bg-white rounded-3xl shadow-premium overflow-hidden">
      {/* Main Player */}
      <div className="bg-wellness-red p-6 md:p-8">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          {/* Episode Artwork */}
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
            <img 
              src={episodes[currentEpisode].image} 
              alt={episodes[currentEpisode].title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Episode Info */}
          <div className="flex-grow text-center md:text-left">
            <p className="text-white/70 text-sm mb-1">Now Playing</p>
            <h3 className="font-serif text-xl md:text-2xl text-white font-semibold mb-1">
              {episodes[currentEpisode].title}
            </h3>
            <p className="text-white/80 text-sm">
              {episodes[currentEpisode].guest}
            </p>
          </div>

          {/* Duration */}
          <div className="text-white/70 text-sm">
            {episodes[currentEpisode].duration}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-white rounded-full" />
          </div>
          <div className="flex justify-between mt-2 text-xs text-white/60">
            <span>15:12</span>
            <span>{episodes[currentEpisode].duration}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-4">
          <button className="text-white/70 hover:text-white transition-colors">
            <SkipBack size={24} />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-wellness-red hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button className="text-white/70 hover:text-white transition-colors">
            <SkipForward size={24} />
          </button>
        </div>
      </div>

      {/* Episode List */}
      <div className="p-4 md:p-6">
        <p className="text-xs font-medium text-muted-charcoal uppercase tracking-wider mb-4">
          Latest Episodes
        </p>
        <div className="space-y-2">
          {episodes.map((episode, index) => (
            <button
              key={index}
              onClick={() => setCurrentEpisode(index)}
              className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                currentEpisode === index 
                  ? 'bg-wellness-red/10' 
                  : 'hover:bg-warm-stone/50'
              }`}
            >
              <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                <img src={episode.image} alt={episode.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow text-left">
                <p className={`font-medium text-sm ${currentEpisode === index ? 'text-wellness-red' : 'text-charcoal'}`}>
                  {episode.title}
                </p>
                <p className="text-xs text-muted-charcoal">{episode.guest}</p>
              </div>
              <span className="text-xs text-soft-grey">{episode.duration}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PodcastPlayer;
