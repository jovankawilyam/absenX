import React from "react";

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-zinc-800 border-opacity-30"></div>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin"></div>
      </div>
    </div>
  );
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  className = "",
  ...props
}) => {
  const baseClasses =
    "px-6 py-3 rounded-xl font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantClasses = {
    primary:
      "bg-white text-black hover:bg-gray-100 hover:shadow-lg active:scale-95",
    secondary:
      "bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700 active:scale-95",
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    />
  );
};

export const Container: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <div className="min-h-screen bg-black text-white flex items-center justify-center px-4">
    <div className="w-full max-w-md">{children}</div>
  </div>
);

export const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="bg-zinc-900 rounded-2xl p-8 border border-zinc-800 shadow-2xl">
    {children}
  </div>
);
