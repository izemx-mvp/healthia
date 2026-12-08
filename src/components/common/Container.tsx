import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
} & ComponentPropsWithoutRef<T>;

export function Container<T extends ElementType = "div">({ as, className, ...props }: ContainerProps<T>) {
  const Comp = as ?? "div";
  return <Comp className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", className)} {...props} />;
}
