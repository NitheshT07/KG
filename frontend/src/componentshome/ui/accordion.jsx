import { useState } from "react";
import { ChevronDown } from "lucide-react";

// Simple utility function for class names
function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function Accordion({ children, className, ...props }) {
  return (
    <div 
      data-slot="accordion" 
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function AccordionItem({ children, className, ...props }) {
  return (
    <div
      data-slot="accordion-item"
      className={cn("border-b border-gray-200 last:border-b-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function AccordionTrigger({ children, className, onClick, ...props }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (e) => {
    setIsOpen(!isOpen);
    if (onClick) onClick(e);
  };

  return (
    <button
      data-slot="accordion-trigger"
      className={cn(
        "flex flex-1 items-start justify-between gap-4 w-full rounded-md py-4 text-left text-sm font-medium transition-all outline-none hover:underline focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:pointer-events-none disabled:opacity-50",
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      <span className="flex-1">{children}</span>
      <ChevronDown 
        className={`text-gray-500 pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200 ${
          isOpen ? "rotate-180" : ""
        }`} 
      />
    </button>
  );
}

export function AccordionContent({ children, className, isOpen, ...props }) {
  return (
    <div
      data-slot="accordion-content"
      className={cn(
        "overflow-hidden text-sm transition-all duration-200",
        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0",
        className
      )}
      {...props}
    >
      <div className={cn("pt-0 pb-4", className)}>{children}</div>
    </div>
  );
}

// Main Accordion component that manages state
export function SimpleAccordion({ items, className }) {
  const [openIndex, setOpenIndex] = useState(null);

  const handleItemClick = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className={cn("w-full", className)}>
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-200 last:border-b-0">
          <button
            onClick={() => handleItemClick(index)}
            className="flex w-full items-center justify-between py-4 text-left font-medium hover:bg-gray-50 transition-colors"
          >
            <span>{item.trigger}</span>
            <ChevronDown 
              className={`transform transition-transform duration-200 ${
                openIndex === index ? "rotate-180" : ""
              }`} 
            />
          </button>
          <div
            className={`overflow-hidden transition-all duration-200 ${
              openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="pb-4">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// Usage example:
/*
function Example() {
  const accordionItems = [
    {
      trigger: "What is KG-ONE?",
      content: "KG-ONE is the employee portal for KG Group, providing tools for HR management, communication, and professional development."
    },
    {
      trigger: "How do I reset my password?",
      content: "You can reset your password by clicking on 'Forgot Password' on the login page or contacting HR support."
    },
    {
      trigger: "Where can I find HR policies?",
      content: "All HR policies are available in the HR Policy section of this portal. You can also contact hr@kggroup.com for specific queries."
    }
  ];

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">FAQs</h2>
      <SimpleAccordion items={accordionItems} />
    </div>
  );
}
*/