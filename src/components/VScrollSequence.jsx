import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform } from 'framer-motion';

const FRAME_COUNT = 192; // frame_0 to frame_191

const VScrollSequence = () => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);

  // Track overall page scroll
  const { scrollYProgress } = useScroll();
  
  // Transform scroll 0-1 to frame index 0-191
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload image sequence
    let loadedCount = 0;
    const loadedImages = [];
    
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frames/frame_${i}.png`; // Verified path from public directory
      img.onload = () => {
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / FRAME_COUNT) * 100));
        if (loadedCount === FRAME_COUNT) {
          setIsLoaded(true);
        }
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useEffect(() => {
    if (!isLoaded || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Draw initial frame
    const img = images[0];
    if (img && img.complete) {
      drawFrame(ctx, canvas, img);
    }

    // Subscribe to framer motion scroll value
    const unsubscribe = frameIndex.on('change', (latest) => {
      const idx = Math.floor(Math.max(0, Math.min(FRAME_COUNT - 1, latest)));
      const nextImg = images[idx];
      
      if (nextImg && nextImg.complete) {
        requestAnimationFrame(() => {
          drawFrame(ctx, canvas, nextImg);
        });
      }
    });

    const handleResize = () => {
      // Need to maintain internal canvas resolution for crispness, then map CSS for contain
      canvas.width = window.innerWidth * window.devicePixelRatio;
      canvas.height = window.innerHeight * window.devicePixelRatio;
      
      const idx = Math.floor(Math.max(0, Math.min(FRAME_COUNT - 1, frameIndex.get())));
      if (images[idx] && images[idx].complete) {
        drawFrame(canvas.getContext('2d'), canvas, images[idx]);
      }
    };

    handleResize(); // Initial sizing
    window.addEventListener('resize', handleResize);

    return () => {
      unsubscribe();
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, images, frameIndex]);

  // Object-contain rendering logic 
  const drawFrame = (ctx, canvas, img) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Calculate aspect ratio fit (cover)
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.width || 1;
    const ih = img.height || 1;

    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = (cw / 2) - (w / 2);
    const y = (ch / 2) - (h / 2);

    ctx.drawImage(img, x, y, w, h);
  };

  return (
    <div className="w-full h-full relative" style={{ backgroundColor: '#000000' }}>
      
      {/* Loading sequence */}
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black z-50 text-cyberYellow font-mono gap-4">
          <div className="w-8 h-8 rounded-full border-t-2 border-r-2 border-cyberYellow animate-spin"></div>
          <p className="text-cyberYellow/70 tracking-widest text-sm uppercase">Loading sequence... {loadingProgress}%</p>
        </div>
      )}

      <canvas 
        ref={canvasRef} 
        className="w-full h-full object-cover relative pointer-events-none mix-blend-screen"
      />

      {/* Lighting / Fog overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black via-transparent to-black opacity-80" />

    </div>
  );
};

export default VScrollSequence;
