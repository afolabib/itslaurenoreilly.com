import { ExternalLink } from 'lucide-react';

const Platforms = () => {
  const platforms = [
    {
      name: 'Spotify',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
        </svg>
      ),
      color: 'bg-[#1DB954]',
      url: 'https://open.spotify.com',
    },
    {
      name: 'Apple Podcasts',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0H5.34zm6.525 2.568c3.217 0 5.737 2.4 5.737 5.494 0 2.248-1.275 4.18-3.146 5.105-.141.065-.232.206-.232.36v.566c0 .165-.134.3-.3.3h-4.12a.3.3 0 01-.3-.3v-.566c0-.154-.091-.295-.232-.36-1.87-.925-3.146-2.857-3.146-5.105 0-3.094 2.52-5.494 5.739-5.494zm0 2.068c-1.933 0-3.397 1.41-3.397 3.426 0 1.47.75 2.716 1.928 3.39.117.066.187.19.187.322v.386h2.564v-.386c0-.132.07-.256.187-.322 1.178-.674 1.928-1.92 1.928-3.39 0-2.016-1.464-3.426-3.397-3.426zm0 1.8a.9.9 0 110 1.8.9.9 0 010-1.8zm-2.09 6.564h4.18a.3.3 0 01.3.3v.566a.3.3 0 01-.3.3h-4.18a.3.3 0 01-.3-.3v-.566a.3.3 0 01.3-.3z"/>
        </svg>
      ),
      color: 'bg-[#9933FF]',
      url: 'https://podcasts.apple.com',
    },
    {
      name: 'YouTube',
      icon: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      ),
      color: 'bg-[#FF0000]',
      url: 'https://youtube.com',
    },
  ];

  return (
    <section id="listen" className="py-20 lg:py-28 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-soft-ivory" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-wellness-red/5" />

      <div className="section-container relative z-10">
        {/* Header - minimal */}
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="text-sm font-medium text-wellness-red uppercase tracking-wider mb-4 block">
            Listen Anywhere
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal leading-tight mb-4">
            Your platform. Your choice.
          </h2>
        </div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {platforms.map((platform, index) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-2xl p-8 text-center transition-all duration-300 hover:shadow-premium hover:-translate-y-2">
                {/* Icon */}
                <div
                  className={`w-20 h-20 rounded-2xl ${platform.color} flex items-center justify-center text-white mx-auto mb-6 transition-transform duration-300 group-hover:scale-110`}
                >
                  {platform.icon}
                </div>

                {/* Content */}
                <h3 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                  {platform.name}
                </h3>

                {/* CTA */}
                <div className="flex items-center justify-center gap-2 text-wellness-red font-medium text-sm mt-4">
                  <span>Listen Now</span>
                  <ExternalLink
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Social clips */}
        <div className="mt-12 text-center reveal">
          <p className="text-muted-charcoal mb-4">Follow for clips</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Instagram', 'TikTok', 'YouTube Shorts', 'LinkedIn'].map((social) => (
              <span
                key={social}
                className="px-5 py-2 bg-wellness-red text-white rounded-full text-sm font-medium"
              >
                {social}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Platforms;
