import { type FC, type HTMLAttributes, type PropsWithChildren } from "react";

import type { GeneralTypes } from "@/types";
import { GENERAL_CONSTANTS } from "@/constants";
import { cn } from "@/utils";

interface Props extends PropsWithChildren<HTMLAttributes<HTMLElement>> {
  className?: string;
  variant?: GeneralTypes.TParagraphVariants;
  component?: GeneralTypes.TParagraphComponents;
}

export const Paragraph: FC<Props> = ({
  children,
  className,
  variant = "subTitle2",
  component: Component = "p",
  ...props
}) => {
  return (
    <Component
      {...props}
      className={cn(GENERAL_CONSTANTS.TYPOGRAPHY_STYLES[variant], className)}
    >
      {children}
    </Component>
  );
};
