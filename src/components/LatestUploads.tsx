import { useEffect, useState } from 'react';
import { ExternalLink, Instagram, Play, Youtube } from 'lucide-react';
import { portraitVideos } from '../data/instagram';

const DISPLAY_COUNT = 4;
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@flyiammrvilla';
const INSTAGRAM_URL = 'https://www.instagram.com/fly_iammrvilla/reels/';

type LatestPost = {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  publishedAt: string;
};

type LatestPosts = {
  youtube: LatestPost[];
};

const emptyPosts: LatestPosts = { youtube: [] };

const formatDate = (iso: string) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

const MoreLink = ({ href, children }: { href: string; children: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex items-center space-x-2 font-semibold text-[#06B391] transition-colors hover:text-[#08908D]"
  >
    <span>{children}</span>
    <ExternalLink className="h-4 w-4" />
  </a>
);

const YouTubeCard = ({ post, isNewest }: { post: LatestPost; isNewest: boolean }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const date = formatDate(post.publishedAt);

  return (
    <article>
      <div className="relative aspect-video w-full bg-gray-900">
        {isPlaying ? (
          <iframe
            className="absolute inset-0 block h-full w-full rounded-2xl"
            src={`https://www.youtube.com/embed/${post.id}?autoplay=1&rel=0`}
            title={post.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0 w-full overflow-hidden rounded-2xl text-left"
            aria-label={`Play ${post.title}`}
          >
            <img
              src={`https://i.ytimg.com/vi/${post.id}/hqdefault.jpg`}
              alt=""
              className="block h-full w-full object-cover"
              loading="lazy"
              onError={(event) => {
                const fallback = `https://i.ytimg.com/vi/${post.id}/mqdefault.jpg`;
                if (event.currentTarget.src !== fallback) {
                  event.currentTarget.src = fallback;
                }
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/50 p-4 transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-8 w-8 fill-white text-white" aria-hidden="true" />
              </div>
            </div>
            {isNewest && (
              <span className="absolute left-3 top-3 rounded-full bg-[#06B391] px-2.5 py-1 text-xs font-semibold text-white">
                Latest
              </span>
            )}
          </button>
        )}
      </div>
      <h4 className="mt-3 line-clamp-2 text-base font-semibold text-white">{post.title}</h4>
      {date && <p className="mt-1 text-sm text-gray-400">{date}</p>}
    </article>
  );
};

const PortraitClip = ({
  src,
  title,
  isNewest,
}: {
  src: string;
  title: string;
  isNewest: boolean;
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article>
      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-gray-900">
        {isPlaying ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src={src}
            autoPlay
            playsInline
            controls
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            className="group absolute inset-0 w-full"
            aria-label={`Play ${title}`}
          >
            <video
              className="h-full w-full object-cover"
              src={`${src}#t=0.1`}
              muted
              playsInline
              preload="metadata"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="rounded-full bg-black/50 p-4 transition-transform group-hover:scale-105">
                <Play className="ml-0.5 h-8 w-8 fill-white text-white" aria-hidden="true" />
              </div>
            </div>
            {isNewest && (
              <span className="absolute left-3 top-3 rounded-full bg-[#06B391] px-2.5 py-1 text-xs font-semibold text-white">
                Latest
              </span>
            )}
          </button>
        )}
      </div>
      <h4 className="mt-3 line-clamp-2 text-base font-semibold text-white">{title}</h4>
    </article>
  );
};

export const useLatestYouTube = (excludeYouTubeId?: string) => {
  const [posts, setPosts] = useState<LatestPosts>(emptyPosts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/latest', { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : emptyPosts))
      .then((data: LatestPosts) => {
        setPosts({
          youtube: Array.isArray(data?.youtube) ? data.youtube : [],
        });
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setPosts(emptyPosts);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const youtube = posts.youtube
    .filter((post) => post.id !== excludeYouTubeId)
    .slice(0, DISPLAY_COUNT);

  return { youtube, loading };
};

export const YouTubeLatest = ({
  youtube,
  loading,
}: {
  youtube: LatestPost[];
  loading: boolean;
}) => {
  const showHeading = loading || youtube.length > 0;

  return (
    <div className="mb-16">
      {showHeading && (
        <div className="mb-10 text-center">
          <h3 className="text-2xl font-bold text-white md:text-3xl">Latest uploads</h3>
          <p className="mx-auto mt-3 max-w-2xl text-gray-300">
            Newest first. The first one is the most recent upload.
          </p>
        </div>
      )}

      {loading && (
        <div className="mb-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
          {[0, 1, 2, 3].map((item) => (
            <div
              key={item}
              className={`aspect-video animate-pulse rounded-2xl bg-gray-900 ${
                item > 1 ? 'hidden sm:block' : ''
              }`}
            />
          ))}
        </div>
      )}

      {!loading && youtube.length > 0 && (
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Youtube className="h-5 w-5 text-[#06B391]" aria-hidden="true" />
            <p className="text-lg font-semibold text-white">YouTube</p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {youtube.map((post, index) => (
              <YouTubeCard key={post.id} post={post} isNewest={index === 0} />
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <MoreLink href={YOUTUBE_CHANNEL_URL}>Watch more on YouTube</MoreLink>
      </div>
    </div>
  );
};

export const PortraitLatest = () => {
  const clips = portraitVideos.filter((video) => video.src).slice(0, 3);

  return (
    <div className="mt-16">
      {clips.length > 0 && (
        <div className="mb-12">
          <div className="mb-4 flex items-center gap-2">
            <Instagram className="h-5 w-5 text-[#06B391]" aria-hidden="true" />
            <p className="text-lg font-semibold text-white">Instagram</p>
          </div>
          <div className="grid grid-cols-2 gap-6 xl:grid-cols-3">
            {clips.map((video, index) => (
              <PortraitClip
                key={video.src}
                src={video.src}
                title={video.title}
                isNewest={index === 0}
              />
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center">
        <MoreLink href={INSTAGRAM_URL}>See more on Instagram</MoreLink>
      </div>
    </div>
  );
};
