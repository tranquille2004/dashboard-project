import React, { useEffect, useRef, useState } from 'react';

const PHOTO = 'https://customer-assets-jt897jd0.emergentagent.net/job_d9bb699b-4a81-4d6f-b624-bd86a4a2f156/artifacts/bhj6fxyw_466079765_494532916974793_4236688815685442536_n.jpg';
const PHOTO_MS = 6000;

// Hero background: photo (slow zoom) crossfading into the plantation video and back
export const HeroMedia = () => {
  const [showVideo, setShowVideo] = useState(false);
  const [cycle, setCycle] = useState(0);
  const videoRef = useRef(null);

  useEffect(() => {
    if (showVideo) {
      const v = videoRef.current;
      if (v) { v.currentTime = 0; v.play().catch(() => setShowVideo(false)); }
      return undefined;
    }
    const timer = setTimeout(() => setShowVideo(true), PHOTO_MS);
    return () => clearTimeout(timer);
  }, [showVideo]);

  const backToPhoto = () => { setShowVideo(false); setCycle((c) => c + 1); };

  return (
    <div className="absolute inset-0 overflow-hidden" data-testid="hero-media">
      <div
        key={cycle}
        className="absolute inset-0 bg-cover bg-center tb-kenburns"
        style={{ backgroundImage: `url('${PHOTO}')`, opacity: showVideo ? 0 : 1, transition: 'opacity 1.6s ease-in-out' }}
        data-testid="hero-photo"
      />
      <video
        ref={videoRef}
        muted playsInline preload="auto"
        onEnded={backToPhoto}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: showVideo ? 1 : 0, transition: 'opacity 1.6s ease-in-out' }}
        data-testid="hero-video"
      >
        <source src="/api/img/theobeans/video/plantage-v2.mp4" type="video/mp4" />
        <source src="/api/img/theobeans/video/plantage-v2.webm" type="video/webm" />
      </video>
      <style>{`
        @keyframes tbKenBurns { from { transform: scale(1); } to { transform: scale(1.12); } }
        .tb-kenburns { animation: tbKenBurns ${PHOTO_MS + 2000}ms ease-out forwards; }
      `}</style>
    </div>
  );
};

export default HeroMedia;
