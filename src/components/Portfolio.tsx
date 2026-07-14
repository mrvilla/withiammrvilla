import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { getFeaturedVideo, getGridVideos, type PortfolioVideo } from '../data/videos';

const youtubeThumb = (id: string) =>
  `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const youtubeEmbedSrc = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;

type LazyYouTubeProps = {
  video: PortfolioVideo;
  featured?: boolean;
};

const LazyYouTube = ({ video, featured = false }: LazyYouTubeProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div>
      <div
        className={`relative aspect-video w-full bg-gray-900 ${
          featured ? 'shadow-lg shadow-[#06B391]/10' : ''
        }`}
      >
        {isPlaying ? (
          <iframe
            className="absolute inset-0 block h-full w-full rounded-2xl [transform:translateZ(0)] [backface-visibility:hidden]"
            src={youtubeEmbedSrc(video.id)}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0 w-full overflow-hidden rounded-2xl text-left"
            aria-label={`Play ${video.title}`}
          >
            <img
              src={youtubeThumb(video.id)}
              alt=""
              className="block h-full w-full object-cover"
              loading={featured ? 'eager' : 'lazy'}
              onError={(event) => {
                const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                if (event.currentTarget.src !== fallback) {
                  event.currentTarget.src = fallback;
                }
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/50 p-5 transition-transform group-hover:scale-105">
                <Play
                  className="ml-1 h-10 w-10 fill-white text-white"
                  aria-hidden="true"
                />
              </div>
            </div>
          </button>
        )}
      </div>

      {featured && (
        <div className="mt-6 text-center md:text-left">
          <span className="mb-2 inline-block rounded-full bg-[#06B391]/20 px-3 py-1 text-xs font-semibold text-[#06B391]">
            {video.category}
          </span>
          <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">{video.title}</h3>
          {video.description && (
            <p className="mt-3 max-w-3xl text-sm text-gray-300 md:text-base">
              {video.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

const Portfolio = () => {
  const featured = getFeaturedVideo();
  const gridVideos = getGridVideos();

  if (!featured) return null;

  return (
    <section id="work" className="bg-black py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-6 text-4xl font-bold text-white md:text-5xl">Featured Work</h2>
          <p className="mx-auto max-w-3xl text-xl text-gray-300">
            Cinematic aerial storytelling from recent projects. More videos coming soon.
          </p>
        </div>

        <div className="mb-10">
          <LazyYouTube video={featured} featured />
        </div>

        {gridVideos.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gridVideos.map((video) => (
              <div key={video.id} className="group">
                <LazyYouTube video={video} />
                <div className="mt-4">
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#06B391]">
                    {video.category}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white transition-colors group-hover:text-[#08908D]">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href="https://www.youtube.com/@flyiammrvilla"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 font-semibold text-[#06B391] transition-colors hover:text-[#08908D]"
          >
            <span>Watch more on YouTube</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
