import type { PropsWithChildren } from "react";
import type React from "react";

export const PrimaryButton: React.FC<
  PropsWithChildren<React.ButtonHTMLAttributes<HTMLButtonElement>>
> = ({ children, className, ...args }) => {
  return (
    <button
      className={`bg-primary rounded-lg text-white text-md px-5 py-3 cursor-pointer hover:bg-primary-dark active:bg-primary-dark ${className}`}
      {...args}
    >
      {children}
    </button>
  );
};
