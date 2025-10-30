import React, { useEffect, useRef } from 'react';
export const FloatingBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const spheres: Array<{
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      color: string;
    }> = [];
    const colors = ['rgba(0, 179, 134, 0.15)', 'rgba(0, 179, 134, 0.1)', 'rgba(15, 60, 76, 0.08)', 'rgba(100, 200, 180, 0.12)'];
    for (let i = 0; i < 8; i++) {
      spheres.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: 40 + Math.random() * 80,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      spheres.forEach(sphere => {
        sphere.x += sphere.vx;
        sphere.y += sphere.vy;
        if (sphere.x < -sphere.radius) sphere.x = canvas.width + sphere.radius;
        if (sphere.x > canvas.width + sphere.radius) sphere.x = -sphere.radius;
        if (sphere.y < -sphere.radius) sphere.y = canvas.height + sphere.radius;
        if (sphere.y > canvas.height + sphere.radius) sphere.y = -sphere.radius;
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(sphere.x, sphere.y, 0, sphere.x, sphere.y, sphere.radius);
        gradient.addColorStop(0, sphere.color);
        gradient.addColorStop(1, 'rgba(0, 179, 134, 0)');
        ctx.fillStyle = gradient;
        ctx.arc(sphere.x, sphere.y, sphere.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
};