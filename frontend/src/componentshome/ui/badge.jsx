import { cn } from "./utils";

// Badge variants configuration (replacing cva)
const badgeVariants = {
  default: "border-transparent bg-blue-600 text-white [a&]:hover:bg-blue-700",
  secondary: "border-transparent bg-gray-100 text-gray-900 [a&]:hover:bg-gray-200",
  destructive: "border-transparent bg-red-600 text-white [a&]:hover:bg-red-700 focus-visible:ring-red-200",
  outline: "text-gray-900 border-gray-300 [a&]:hover:bg-gray-50 [a&]:hover:text-gray-900",
  success: "border-transparent bg-green-600 text-white [a&]:hover:bg-green-700",
  warning: "border-transparent bg-yellow-500 text-white [a&]:hover:bg-yellow-600",
  info: "border-transparent bg-blue-500 text-white [a&]:hover:bg-blue-600"
};

// Base badge styles
const badgeBaseStyles = "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-blue-500 focus-visible:ring-blue-200 focus-visible:ring-[3px] transition-[color,box-shadow] overflow-hidden";

export function Badge({
  className,
  variant = "default",
  asChild = false,
  children,
  ...props
}) {
  const variantStyles = badgeVariants[variant] || badgeVariants.default;
  
  // Simple Slot implementation
  const Comp = asChild ? 'span' : 'span';
  
  // If asChild is true, we need to clone the element with merged classes
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(badgeBaseStyles, variantStyles, className, children.props.className),
      ...props
    });
  }

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeBaseStyles, variantStyles, className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

// Pre-built badge components for common use cases
export function DefaultBadge({ children, className, ...props }) {
  return (
    <Badge variant="default" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function SecondaryBadge({ children, className, ...props }) {
  return (
    <Badge variant="secondary" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function DestructiveBadge({ children, className, ...props }) {
  return (
    <Badge variant="destructive" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function OutlineBadge({ children, className, ...props }) {
  return (
    <Badge variant="outline" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function SuccessBadge({ children, className, ...props }) {
  return (
    <Badge variant="success" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function WarningBadge({ children, className, ...props }) {
  return (
    <Badge variant="warning" className={className} {...props}>
      {children}
    </Badge>
  );
}

export function InfoBadge({ children, className, ...props }) {
  return (
    <Badge variant="info" className={className} {...props}>
      {children}
    </Badge>
  );
}

// Status badge components (common use cases)
export function StatusBadge({ status, children, className, ...props }) {
  const statusVariants = {
    active: "success",
    inactive: "secondary",
    pending: "warning",
    approved: "success",
    rejected: "destructive",
    draft: "outline",
    published: "info"
  };

  const variant = statusVariants[status] || "default";

  return (
    <Badge variant={variant} className={className} {...props}>
      {children || status}
    </Badge>
  );
}

// Usage Examples:
/*
// Basic usage with variants
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>

// With icons
<Badge variant="success">
  <CheckCircle className="size-3" />
  Completed
</Badge>

<Badge variant="warning">
  <AlertTriangle className="size-3" />
  Pending
</Badge>

// Using pre-built components
<SuccessBadge>Success</SuccessBadge>
<WarningBadge>Warning</WarningBadge>
<InfoBadge>Information</InfoBadge>

// Status badges
<StatusBadge status="active">Active</StatusBadge>
<StatusBadge status="pending">Pending Review</StatusBadge>
<StatusBadge status="rejected">Rejected</StatusBadge>

// With asChild prop (for making other elements look like badges)
<Badge asChild variant="outline">
  <a href="/settings" className="cursor-pointer">
    Settings
  </a>
</Badge>

// Different sizes (custom classes)
<Badge className="px-3 py-1 text-sm">Large Badge</Badge>
<Badge className="px-1.5 py-0.5 text-xs">Small Badge</Badge>

// Badge groups
<div className="flex gap-2 flex-wrap">
  <Badge variant="default">React</Badge>
  <Badge variant="secondary">JavaScript</Badge>
  <Badge variant="success">Tailwind</Badge>
  <Badge variant="outline">CSS</Badge>
</div>
*/