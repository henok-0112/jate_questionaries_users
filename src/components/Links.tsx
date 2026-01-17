import type { PropsWithChildren } from "react";
import type React from "react";
import { Link, type To } from "react-router";

export const ButtonLink: React.FC<
  PropsWithChildren<React.AnchorHTMLAttributes<HTMLAnchorElement>>
> = ({ children, className, ...args }) => {
  return (
    <a
      className={`bg-primary rounded-lg text-white text-md px-5 py-3 cursor-pointer hover:bg-primary-dark active:bg-primary-dark ${className}`}
      {...args}
    >
      {children}
    </a>
  );
};

type ButtonRouterLinkProps = {
  to: To;
  className?: String;
  args?: React.AnchorHTMLAttributes<HTMLAnchorElement>;
};
export const ButtonRouterLink: React.FC<
  PropsWithChildren<ButtonRouterLinkProps>
> = ({ children, to, className, ...args }) => {
  return (
    <Link
      className={`bg-primary rounded-lg text-white text-md px-5 py-3 cursor-pointer hover:bg-primary-dark active:bg-primary-dark ${className}`}
      to={to}
      {...args}
    >
      {children}
    </Link>
  );
};
