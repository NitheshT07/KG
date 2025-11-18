export function AspectRatio({ ratio = 16 / 9, children, className, style, ...props }) {
  return (
    <div
      data-slot="aspect-ratio"
      className={className}
      style={{
        position: 'relative',
        width: '100%',
        paddingBottom: `${(1 / ratio) * 100}%`,
        ...style
      }}
      {...props}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%'
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Usage Examples:
/*
// 16:9 aspect ratio (default)
<AspectRatio ratio={16/9}>
  <img 
    src="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800" 
    alt="Office" 
    className="w-full h-full object-cover rounded-lg"
  />
</AspectRatio>

// 1:1 aspect ratio (square)
<AspectRatio ratio={1}>
  <img 
    src="https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=400" 
    alt="Square" 
    className="w-full h-full object-cover rounded-lg"
  />
</AspectRatio>

// 4:3 aspect ratio
<AspectRatio ratio={4/3}>
  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
    <span className="text-white font-bold text-xl">4:3 Content</span>
  </div>
</AspectRatio>

// Video embed
<AspectRatio ratio={16/9}>
  <iframe
    src="https://www.youtube.com/embed/dQw4w9WgXcQ"
    title="YouTube video"
    className="w-full h-full rounded-lg"
    allowFullScreen
  />
</AspectRatio>
*/