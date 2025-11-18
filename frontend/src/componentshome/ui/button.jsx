import { cn } from "./utils";

// Button variants configuration (replacing cva)
const buttonVariantsConfig = {
  variant: {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-200",
    outline: "border border-gray-300 bg-white text-gray-900 hover:bg-gray-50",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    ghost: "hover:bg-gray-100 hover:text-gray-900",
    link: "text-blue-600 underline-offset-4 hover:underline",
    success: "bg-green-600 text-white hover:bg-green-700",
    warning: "bg-yellow-500 text-white hover:bg-yellow-600"
  },
  size: {
    default: "h-9 px-4 py-2 has-[>svg]:px-3",
    sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
    lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
    icon: "size-9 rounded-md",
    xl: "h-12 rounded-md px-8 has-[>svg]:px-6"
  }
};

// Base button styles
const buttonBaseStyles = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-blue-500 focus-visible:ring-blue-200 focus-visible:ring-[3px]";

export function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  children,
  ...props
}) {
  const variantStyles = buttonVariantsConfig.variant[variant] || buttonVariantsConfig.variant.default;
  const sizeStyles = buttonVariantsConfig.size[size] || buttonVariantsConfig.size.default;

  // Simple Slot implementation
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn(buttonBaseStyles, variantStyles, sizeStyles, className, children.props.className),
      ...props
    });
  }

  const Comp = 'button';

  return (
    <Comp
      data-slot="button"
      className={cn(buttonBaseStyles, variantStyles, sizeStyles, className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

// Pre-built button components for common use cases
export function PrimaryButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="default" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function SecondaryButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="secondary" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function DestructiveButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="destructive" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function OutlineButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="outline" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function GhostButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="ghost" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function LinkButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="link" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function SuccessButton({ children, className, size = "default", ...props }) {
  return (
    <Button variant="success" size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

export function IconButton({ children, className, size = "icon", ...props }) {
  return (
    <Button size={size} className={className} {...props}>
      {children}
    </Button>
  );
}

// Loading button component
export function LoadingButton({ 
  loading = false, 
  loadingText = "Loading...", 
  children, 
  className, 
  ...props 
}) {
  return (
    <Button className={className} disabled={loading} {...props}>
      {loading ? (
        <>
          <div className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          {loadingText}
        </>
      ) : (
        children
      )}
    </Button>
  );
}

// Button group component
export function ButtonGroup({ children, className, ...props }) {
  return (
    <div
      className={cn("inline-flex rounded-md shadow-sm", className)}
      {...props}
    >
      {React.Children.map(children, (child, index) => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child, {
            className: cn(
              "rounded-none focus:z-10",
              index === 0 && "rounded-l-md",
              index === React.Children.count(children) - 1 && "rounded-r-md",
              index > 0 && "border-l-0",
              child.props.className
            )
          });
        }
        return child;
      })}
    </div>
  );
}

// Usage Examples:
/*
// Basic button variants
<Button variant="default">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>
<Button variant="success">Success</Button>

// Button sizes
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="xl">Extra Large</Button>
<Button size="icon">
  <Settings className="size-4" />
</Button>

// Buttons with icons
<Button variant="default">
  <Plus className="size-4" />
  Add Item
</Button>

<Button variant="outline" size="sm">
  Download
  <Download className="size-4" />
</Button>

// Using pre-built components
<PrimaryButton>Save Changes</PrimaryButton>
<SecondaryButton>Cancel</SecondaryButton>
<DestructiveButton>Delete</DestructiveButton>
<OutlineButton>Edit</OutlineButton>

// Loading button
<LoadingButton loading={true}>
  Submit
</LoadingButton>

<LoadingButton loading={isLoading} loadingText="Processing...">
  Process Data
</LoadingButton>

// Icon button
<IconButton>
  <Settings className="size-4" />
</IconButton>

<IconButton size="sm">
  <Edit className="size-3" />
</IconButton>

// Button group
<ButtonGroup>
  <Button variant="outline">One</Button>
  <Button variant="outline">Two</Button>
  <Button variant="outline">Three</Button>
</ButtonGroup>

// Using asChild prop
<Button asChild variant="outline">
  <a href="/profile">View Profile</a>
</Button>

<Button asChild>
  <div onClick={() => console.log('Custom element')}>
    Custom Element
  </div>
</Button>

// Disabled state
<Button disabled variant="default">
  Disabled Button
</Button>

// Full width button
<Button className="w-full">
  Full Width Button
</Button>
*/