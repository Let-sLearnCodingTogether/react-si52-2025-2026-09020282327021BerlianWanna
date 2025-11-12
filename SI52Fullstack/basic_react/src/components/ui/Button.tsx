import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className?: string;
}

function MyButton({ children, className }: ButtonProps) {
  return (
    <button className={`btn ${className} me-2 mb-2`}>
      {children}
    </button>
  );
}

export default MyButton;
