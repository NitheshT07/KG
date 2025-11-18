import { useState, createContext, useContext } from "react";

// Simple utility function for class names
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

// Button variants utility (since we removed the button dependency)
function buttonVariants({ variant = "default", size = "default", className = "" } = {}) {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  
  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-900",
    secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200",
    ghost: "hover:bg-gray-100 hover:text-gray-900",
    link: "text-blue-600 underline-offset-4 hover:underline",
  };

  const sizes = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  return cn(baseStyles, variants[variant], sizes[size], className);
}

// Alert Dialog Context
const AlertDialogContext = createContext();

export function AlertDialog({ children, open: controlledOpen, onOpenChange, ...props }) {
  const [internalOpen, setInternalOpen] = useState(false);
  
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  
  const setOpen = (value) => {
    if (!isControlled) {
      setInternalOpen(value);
    }
    onOpenChange?.(value);
  };

  return (
    <AlertDialogContext.Provider value={{ open, setOpen }}>
      <div data-slot="alert-dialog" {...props}>
        {children}
      </div>
    </AlertDialogContext.Provider>
  );
}

export function AlertDialogTrigger({ children, ...props }) {
  const { setOpen } = useContext(AlertDialogContext);
  
  return (
    <button
      data-slot="alert-dialog-trigger"
      onClick={() => setOpen(true)}
      {...props}
    >
      {children}
    </button>
  );
}

export function AlertDialogOverlay({ className, onClick, ...props }) {
  const { open, setOpen } = useContext(AlertDialogContext);
  
  if (!open) return null;

  return (
    <div
      data-slot="alert-dialog-overlay"
      className={cn(
        "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-200",
        open ? "opacity-100" : "opacity-0",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        setOpen(false);
      }}
      {...props}
    />
  );
}

export function AlertDialogContent({ className, children, ...props }) {
  const { open, setOpen } = useContext(AlertDialogContext);
  
  if (!open) return null;

  return (
    <>
      <AlertDialogOverlay />
      <div
        data-slot="alert-dialog-content"
        className={cn(
          "fixed top-1/2 left-1/2 z-50 w-full max-w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gray-200 bg-white p-6 shadow-lg transition-all duration-200 sm:max-w-lg",
          open ? "opacity-100 scale-100" : "opacity-0 scale-95",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </>
  );
}

export function AlertDialogHeader({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-header"
      className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({ className, ...props }) {
  return (
    <div
      data-slot="alert-dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        className,
      )}
      {...props}
    />
  );
}

export function AlertDialogTitle({ className, ...props }) {
  return (
    <h2
      data-slot="alert-dialog-title"
      className={cn("text-lg font-semibold text-gray-900", className)}
      {...props}
    />
  );
}

export function AlertDialogDescription({ className, ...props }) {
  return (
    <p
      data-slot="alert-dialog-description"
      className={cn("text-sm text-gray-600", className)}
      {...props}
    />
  );
}

export function AlertDialogAction({ className, onClick, children, ...props }) {
  const { setOpen } = useContext(AlertDialogContext);
  
  const handleClick = (e) => {
    onClick?.(e);
    setOpen(false);
  };

  return (
    <button
      className={cn(buttonVariants(), className)}
      onClick={handleClick}
      {...props}
    >
      {children}
    </button>
  );
}

export function AlertDialogCancel({ className, onClick, children, ...props }) {
  const { setOpen } = useContext(AlertDialogContext);
  
  const handleClick = (e) => {
    onClick?.(e);
    setOpen(false);
  };

  return (
    <button
      className={cn(buttonVariants({ variant: "outline" }), className)}
      onClick={handleClick}
      {...props}
    >
      {children || "Cancel"}
    </button>
  );
}

// Simple Alert Dialog Hook for easy usage
export function useAlertDialog() {
  const [isOpen, setIsOpen] = useState(false);

  const open = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return { isOpen, open, close };
}

// Complete Alert Dialog Component for easy usage
export function SimpleAlertDialog({ 
  open, 
  onOpenChange, 
  title, 
  description, 
  actionText = "Continue", 
  cancelText = "Cancel",
  onAction,
  onCancel,
  children 
}) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          {description && (
            <AlertDialogDescription>{description}</AlertDialogDescription>
          )}
        </AlertDialogHeader>
        {children}
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onCancel}>
            {cancelText}
          </AlertDialogCancel>
          <AlertDialogAction onClick={onAction}>
            {actionText}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// Usage Example:
/*
function Example() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <div className="p-6">
      <button 
        onClick={() => setIsDialogOpen(true)}
        className={buttonVariants()}
      >
        Open Dialog
      </button>

      <SimpleAlertDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        title="Are you sure?"
        description="This action cannot be undone. This will permanently delete your account and remove your data from our servers."
        actionText="Delete Account"
        onAction={() => {
          console.log("Account deleted!");
          setIsDialogOpen(false);
        }}
        onCancel={() => {
          console.log("Cancelled!");
          setIsDialogOpen(false);
        }}
      />
    </div>
  );
}
*/