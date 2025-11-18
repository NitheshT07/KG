import { useState } from "react";
import { cn } from "./utils";

export function Avatar({ className, children, ...props }) {
  return (
    <div
      data-slot="avatar"
      className={cn(
        "relative flex size-10 shrink-0 overflow-hidden rounded-full bg-gray-100",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AvatarImage({ 
  className, 
  src, 
  alt = "Avatar", 
  onError,
  ...props 
}) {
  const [imageError, setImageError] = useState(false);

  const handleError = (e) => {
    setImageError(true);
    onError?.(e);
  };

  if (!src || imageError) {
    return null;
  }

  return (
    <img
      data-slot="avatar-image"
      src={src}
      alt={alt}
      className={cn("aspect-square size-full object-cover", className)}
      onError={handleError}
      {...props}
    />
  );
}

export function AvatarFallback({ 
  className, 
  children, 
  delayMs = 0,
  ...props 
}) {
  // Simple implementation - in a real app you might want to use setTimeout for delayMs
  return (
    <div
      data-slot="avatar-fallback"
      className={cn(
        "bg-gray-200 flex size-full items-center justify-center rounded-full text-gray-600 font-medium",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// Complete Avatar component with automatic fallback
export function UserAvatar({ 
  src, 
  alt, 
  fallback, 
  className,
  size = "md",
  ...props 
}) {
  const [imageError, setImageError] = useState(false);
  
  const sizeClasses = {
    sm: "size-8",
    md: "size-10",
    lg: "size-12",
    xl: "size-16"
  };

  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'US';
  };

  const getFallbackContent = () => {
    if (fallback) {
      return typeof fallback === 'string' ? getInitials(fallback) : fallback;
    }
    if (alt) {
      return getInitials(alt);
    }
    return 'US';
  };

  return (
    <Avatar className={cn(sizeClasses[size], className)} {...props}>
      {src && !imageError ? (
        <AvatarImage 
          src={src} 
          alt={alt} 
          onError={() => setImageError(true)}
        />
      ) : null}
      <AvatarFallback>
        {getFallbackContent()}
      </AvatarFallback>
    </Avatar>
  );
}

// Usage Examples:
/*
// Basic usage with individual components
<Avatar className="size-12">
  <AvatarImage src="https://github.com/shadcn.png" alt="User" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>

// Using the complete UserAvatar component
<UserAvatar 
  src="https://github.com/shadcn.png" 
  alt="Shad Cn" 
  size="lg"
/>

// Avatar with fallback only (when no image)
<UserAvatar 
  alt="John Doe" 
  size="xl"
/>

// Custom fallback content
<Avatar className="size-16">
  <AvatarFallback className="bg-blue-500 text-white">
    <User className="size-8" />
  </AvatarFallback>
</Avatar>

// Different sizes
<div className="flex gap-4 items-center">
  <UserAvatar alt="Small" size="sm" />
  <UserAvatar alt="Medium" size="md" />
  <UserAvatar alt="Large" size="lg" />
  <UserAvatar alt="XLarge" size="xl" />
</div>

// Avatar group example
export function AvatarGroup({ avatars, max = 4, size = "md" }) {
  const visibleAvatars = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex -space-x-2">
      {visibleAvatars.map((avatar, index) => (
        <UserAvatar
          key={index}
          src={avatar.src}
          alt={avatar.alt}
          size={size}
          className="border-2 border-white"
        />
      ))}
      {remaining > 0 && (
        <Avatar className={cn(
          "border-2 border-white bg-gray-300 text-gray-600 font-medium",
          size === "sm" && "size-8",
          size === "md" && "size-10",
          size === "lg" && "size-12",
          size === "xl" && "size-16"
        )}>
          <AvatarFallback>+{remaining}</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

// Usage of AvatarGroup
<AvatarGroup
  avatars={[
    { src: "https://github.com/user1.png", alt: "User 1" },
    { src: "https://github.com/user2.png", alt: "User 2" },
    { alt: "User 3" },
    { alt: "User 4" },
    { alt: "User 5" },
  ]}
  max={3}
  size="md"
/>
*/