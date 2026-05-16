import clsx from "clsx";
import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export const Container = ({ children, className }: ContainerProps) => (
  <div className={clsx("mx-auto w-full max-w-[1120px] px-5 sm:px-6", className)}>{children}</div>
);
