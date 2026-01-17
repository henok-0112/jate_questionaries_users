import type { InputHTMLAttributes } from "react";
import type React from "react";

export const PrimaryInput: React.FC<InputHTMLAttributes<HTMLInputElement>> = ({
  className,
  ...args
}) => {
  return (
    <input
      className={`px-3 py-3 border-2 rounded-lg w-full placeholder:text-primary/30 outline-none text-black border-primary ${className}`}
      {...args}
    />
  );
};
