import { ExternalLink } from 'lucide-react';

const GALLERY_URL = 'https://bello.art/flyiammrvilla/gallery';

const Exhibition = () => (
  <section id="exhibition" className="scroll-mt-4 bg-black px-4 pb-8 pt-8 md:pb-12 md:pt-12">
    <div className="mx-auto max-w-7xl">
      <h1 className="sr-only">
        Aerial cinematography for Film, Tourism, Real Estate, and more.
      </h1>
      <div className="mb-6 text-center">
        <span className="inline-block rounded-full bg-[#06B391]/20 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#06B391]">
          Exhibition
        </span>
        <h2 className="mt-3 text-2xl font-bold text-white md:text-4xl">
          Stories from Above: The World in Motion
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-gray-300">
          Step inside the 3D virtual gallery.
        </p>
      </div>

      <div className="relative h-[65svh] max-h-[700px] min-h-[420px] w-full overflow-hidden rounded-2xl bg-[#0a0a0a] shadow-[0_20px_40px_rgba(0,0,0,0.4)] md:h-[700px]">
        <iframe
          src={GALLERY_URL}
          title="Stories from Above: The World in Motion — 3D Virtual Gallery"
          className="absolute inset-0 h-full w-full border-0"
          allow="fullscreen; xr-spatial-tracking"
          allowFullScreen
          loading="lazy"
        />
      </div>

      <div className="mt-4 flex justify-center">
        <a
          href={GALLERY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 font-semibold text-[#06B391] transition-colors hover:text-[#08908D]"
        >
          <span>Open the gallery full screen</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  </section>
);

export default Exhibition;
