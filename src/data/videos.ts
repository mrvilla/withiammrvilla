export type PortfolioVideo = {
  id: string;
  title: string;
  category: string;
  featured?: boolean;
  description?: string;
};

/**
 * Add new YouTube videos here.
 * `id` is the YouTube video ID from youtu.be/ID or youtube.com/watch?v=ID
 */
export const videos: PortfolioVideo[] = [
  {
    id: 'NkqV2eRsdpw',
    title: 'A Cinematic Black & White Drone Journey | Stories From Above',
    category: 'Creative',
    featured: true,
    description:
      'Every city has its own rhythm. Every journey has a story. Discover countries, cities, landscapes, and global events from a completely new point of view — spanning Spain, Germany, Sweden, Japan, Colombia, and beyond.',
  },
];

export const getFeaturedVideo = () =>
  videos.find((video) => video.featured) ?? videos[0];

export const getGridVideos = () =>
  videos.filter((video) => video !== getFeaturedVideo());
