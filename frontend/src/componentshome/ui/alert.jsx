import { cn } from "./utils";

// Alert variants configuration (replacing cva)
const alertVariants = {
  default: "bg-white text-gray-900 border-gray-200",
  destructive: "text-red-900 bg-red-50 border-red-200 [&>svg]:text-current",
  warning: "text-amber-900 bg-amber-50 border-amber-200 [&>svg]:text-current",
  success: "text-green-900 bg-green-50 border-green-200 [&>svg]:text-current",
  info: "text-blue-900 bg-blue-50 border-blue-200 [&>svg]:text-current"
};

// Base alert styles
const alertBaseStyles = "relative w-full rounded-lg border px-4 py-3 text-sm grid has-[>svg]:grid-cols-[calc(var(--spacing)*4)_1fr] grid-cols-[0_1fr] has-[>svg]:gap-x-3 gap-y-0.5 items-start [&>svg]:size-4 [&>svg]:translate-y-0.5 [&>svg]:text-current";

export function Alert({
  className,
  variant = "default",
  children,
  ...props
}) {
  const variantStyles = alertVariants[variant] || alertVariants.default;
  
  return (
    <div
      data-slot="alert"
      role="alert"
      className={cn(alertBaseStyles, variantStyles, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function AlertTitle({ className, children, ...props }) {
  return (
    <div
      data-slot="alert-title"
      className={cn(
        "col-start-2 line-clamp-1 min-h-4 font-medium tracking-tight text-gray-900",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function AlertDescription({
  className,
  children,
  ...props
}) {
  return (
    <div
      data-slot="alert-description"
      className={cn(
        "text-gray-600 col-start-2 grid justify-items-start gap-1 text-sm [&_p]:leading-relaxed",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// Pre-built alert components for common use cases
export function SuccessAlert({ title, description, className, ...props }) {
  return (
    <Alert variant="success" className={className} {...props}>
      <AlertTitle>{title}</AlertTitle>
      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}

export function ErrorAlert({ title, description, className, ...props }) {
  return (
    <Alert variant="destructive" className={className} {...props}>
      <AlertTitle>{title}</AlertTitle>
      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}

export function WarningAlert({ title, description, className, ...props }) {
  return (
    <Alert variant="warning" className={className} {...props}>
      <AlertTitle>{title}</AlertTitle>
      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}

export function InfoAlert({ title, description, className, ...props }) {
  return (
    <Alert variant="info" className={className} {...props}>
      <AlertTitle>{title}</AlertTitle>
      {description && <AlertDescription>{description}</AlertDescription>}
    </Alert>
  );
}

// Usage Examples:
/*
// Basic usage
<Alert variant="success">
  <AlertTitle>Success!</AlertTitle>
  <AlertDescription>Your action was completed successfully.</AlertDescription>
</Alert>

// With icon
<Alert variant="destructive">
  <svg>⚠️</svg>
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>Something went wrong. Please try again.</AlertDescription>
</Alert>

// Using pre-built components
<SuccessAlert 
  title="Profile Updated" 
  description="Your profile has been updated successfully." 
/>

<ErrorAlert 
  title="Upload Failed" 
  description="The file could not be uploaded. Please check your connection." 
/>

<WarningAlert 
  title="Session Expiring" 
  description="Your session will expire in 5 minutes." 
/>

<InfoAlert 
  title="New Feature" 
  description="Check out our latest updates in the settings panel." 
/>
*/