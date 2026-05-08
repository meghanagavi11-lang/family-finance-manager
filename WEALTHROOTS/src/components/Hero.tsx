import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number>(0);
  const fadeTimeoutRef = useRef<number>(0);
  const navigate = useNavigate();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const checkVideoTime = () => {
      if (!video) return;

      const fadeOutDuration = 500;
      const fadeInDuration = 500;
      const currentTime = video.currentTime * 1000;
      const duration = video.duration * 1000;
      const timeToEnd = duration - currentTime;

      if (timeToEnd <= fadeOutDuration && timeToEnd > 0) {
        video.style.opacity = (timeToEnd / fadeOutDuration).toString();
      } else if (currentTime <= fadeInDuration) {
        video.style.opacity = (currentTime / fadeInDuration).toString();
      } else {
        video.style.opacity = '1';
      }

      animationFrameRef.current = requestAnimationFrame(checkVideoTime);
    };

    const handlePlay = () => {
      checkVideoTime();
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      fadeTimeoutRef.current = window.setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(err => console.error('Error playing video:', err));
        }
      }, 100);
    };

    video.addEventListener('play', handlePlay);
    video.addEventListener('ended', handleEnded);
    video.play().catch(err => console.error('Error playing video:', err));

    return () => {
      if (fadeTimeoutRef.current) clearTimeout(fadeTimeoutRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center text-center overflow-hidden bg-background">
      {/* Video Background */}
      <video
        ref={videoRef}
        className="absolute top-[200px] inset-auto w-full h-auto object-cover opacity-0"
        style={{
          position: 'absolute',
          top: '200px',
          right: '0',
          bottom: '0',
          left: '0',
          width: '100%',
          height: 'auto',
          objectFit: 'cover',
        }}
        playsInline
        muted
        loop={false}
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4"
          type="video/mp4"
        />
      </video>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 px-4 max-w-4xl mx-auto">
        <div className="space-y-6">
          {/* Logo */}
          <div className="fade-rise flex justify-center">
            <span className="text-primary text-4xl font-black tracking-tight">WealthRoots</span>
          </div>

          {/* Tagline */}
          <p className="text-sm sm:text-base text-on-surface-variant max-w-lg mx-auto fade-rise-delay leading-relaxed font-sans">
            Where family finances take root.
          </p>

          {/* CTA Button */}
          <div className="fade-rise-delay-2">
            <button
              onClick={() => navigate('/login')}
              className="btn-primary px-8 py-3 text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
