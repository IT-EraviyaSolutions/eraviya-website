import heroVideo from "@/assets/videos/hero-background-video.mp4"

interface VideoBackgroundProps {
  videoSrc?: string
  posterSrc?: string
  className?: string
}

export function VideoBackground({
  videoSrc = heroVideo,
  posterSrc = "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1920&q=80",
  className = "",
}: VideoBackgroundProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className} -z-10`}>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
