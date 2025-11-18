import { ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "./utils";

export function Breadcrumb({ children, className, ...props }) {
  return (
    <nav 
      aria-label="breadcrumb" 
      data-slot="breadcrumb" 
      className={className}
      {...props}
    >
      {children}
    </nav>
  );
}

export function BreadcrumbList({ className, children, ...props }) {
  return (
    <ol
      data-slot="breadcrumb-list"
      className={cn(
        "text-gray-600 flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5",
        className,
      )}
      {...props}
    >
      {children}
    </ol>
  );
}

export function BreadcrumbItem({ className, children, ...props }) {
  return (
    <li
      data-slot="breadcrumb-item"
      className={cn("inline-flex items-center gap-1.5", className)}
      {...props}
    >
      {children}
    </li>
  );
}

export function BreadcrumbLink({
  asChild = false,
  className,
  children,
  href,
  onClick,
  ...props
}) {
  // Simple implementation of asChild functionality
  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children, {
      className: cn("hover:text-gray-900 transition-colors", className, children.props.className),
      ...props
    });
  }

  return (
    <a
      data-slot="breadcrumb-link"
      href={href}
      onClick={onClick}
      className={cn("hover:text-gray-900 transition-colors cursor-pointer", className)}
      {...props}
    >
      {children}
    </a>
  );
}

export function BreadcrumbPage({ className, children, ...props }) {
  return (
    <span
      data-slot="breadcrumb-page"
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn("text-gray-900 font-medium", className)}
      {...props}
    >
      {children}
    </span>
  );
}

export function BreadcrumbSeparator({
  children,
  className,
  ...props
}) {
  return (
    <li
      data-slot="breadcrumb-separator"
      role="presentation"
      aria-hidden="true"
      className={cn("[&>svg]:size-3.5 text-gray-400", className)}
      {...props}
    >
      {children ?? <ChevronRight className="size-3.5" />}
    </li>
  );
}

export function BreadcrumbEllipsis({
  className,
  ...props
}) {
  return (
    <span
      data-slot="breadcrumb-ellipsis"
      role="presentation"
      aria-hidden="true"
      className={cn("flex size-6 items-center justify-center text-gray-400", className)}
      {...props}
    >
      <MoreHorizontal className="size-4" />
      <span className="sr-only">More</span>
    </span>
  );
}

// Complete Breadcrumb component for easy usage
export function SimpleBreadcrumb({ items, className, separator = <ChevronRight className="size-3.5" />, ...props }) {
  return (
    <Breadcrumb className={className} {...props}>
      <BreadcrumbList>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              {item.href ? (
                <BreadcrumbLink href={item.href}>
                  {item.icon && <item.icon className="size-4" />}
                  {item.label}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>
                  {item.icon && <item.icon className="size-4" />}
                  {item.label}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {index < items.length - 1 && (
              <BreadcrumbSeparator>
                {separator}
              </BreadcrumbSeparator>
            )}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Breadcrumb with ellipsis for long paths
export function BreadcrumbWithEllipsis({ items, maxItems = 3, className, ...props }) {
  if (items.length <= maxItems) {
    return <SimpleBreadcrumb items={items} className={className} {...props} />;
  }

  const firstItems = items.slice(0, 1);
  const lastItems = items.slice(-(maxItems - 1));
  const hiddenItems = items.slice(1, items.length - lastItems.length);

  return (
    <Breadcrumb className={className} {...props}>
      <BreadcrumbList>
        {/* First item */}
        {firstItems.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              <BreadcrumbLink href={item.href}>
                {item.icon && <item.icon className="size-4" />}
                {item.label}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </React.Fragment>
        ))}

        {/* Ellipsis for hidden items */}
        <BreadcrumbItem>
          <BreadcrumbEllipsis />
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        {/* Last items */}
        {lastItems.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbItem>
              {item.href && index < lastItems.length - 1 ? (
                <BreadcrumbLink href={item.href}>
                  {item.icon && <item.icon className="size-4" />}
                  {item.label}
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage>
                  {item.icon && <item.icon className="size-4" />}
                  {item.label}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
            {index < lastItems.length - 1 && <BreadcrumbSeparator />}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}

// Usage Examples:
/*
// Basic breadcrumb
<SimpleBreadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Electronics", href: "/products/electronics" },
    { label: "Smartphones" }
  ]}
/>

// Breadcrumb with icons
<SimpleBreadcrumb
  items={[
    { label: "Home", href: "/", icon: Home },
    { label: "Settings", href: "/settings", icon: Settings },
    { label: "Profile" }
  ]}
/>

// Breadcrumb with custom separator
<SimpleBreadcrumb
  items={[
    { label: "Home", href: "/" },
    { label: "Docs", href: "/docs" },
    { label: "Getting Started" }
  ]}
  separator={<span className="mx-1">/</span>}
/>

// Breadcrumb with ellipsis for long paths
<BreadcrumbWithEllipsis
  items={[
    { label: "Home", href: "/" },
    { label: "Products", href: "/products" },
    { label: "Electronics", href: "/products/electronics" },
    { label: "Mobile", href: "/products/electronics/mobile" },
    { label: "Smartphones", href: "/products/electronics/mobile/smartphones" },
    { label: "Flagship Models" }
  ]}
  maxItems={4}
/>

// Using individual components for more control
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/products">Products</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Current Page</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>

// Breadcrumb with asChild prop
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink asChild>
        <button onClick={() => console.log('Home clicked')}>
          Home
        </button>
      </BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Current</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
*/