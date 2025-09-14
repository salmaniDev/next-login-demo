import type { FC, HTMLAttributes, InputHTMLAttributes, ReactNode } from "react";

import { cn } from "@/utils";
import { Paragraph } from "@/components/ui/paragraph";
import { GENERAL_CONSTANTS } from "@/constants";
import type { GeneralTypes } from "@/types";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelProps?: HTMLAttributes<HTMLParagraphElement>;
  containerProps?: HTMLAttributes<HTMLDivElement>;
  className?: string;
  errorMessage?: string;
  labelVariant?: GeneralTypes.TParagraphVariants;
  isRequired?: boolean;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  inputParent?: HTMLAttributes<HTMLDivElement>;
}

export const Input: FC<Props> = ({
  label,
  labelProps,
  containerProps = {},
  className,
  errorMessage,
  labelVariant = "body3",
  isRequired,
  startAdornment,
  endAdornment,
  inputParent,
  ...inputProps
}) => {
  return (
    <div
      {...containerProps}
      className={cn("flex flex-col gap-[8px]", containerProps?.className)}
    >
      {label && (
        <Paragraph {...labelProps} variant={labelVariant}>
          {label}
          {isRequired && <span className="text-red-500"> *</span>}
        </Paragraph>
      )}
      <div
        {...inputParent}
        className={cn(
          "flex items-center border border-gray-400 rounded-sm",
          inputParent?.className,
          {
            "pr-3": !!startAdornment,
            "pl-3": !!endAdornment,
          }
        )}
      >
        {startAdornment}
        <input
          className={cn(
            "w-full px-3 focus-visible:border-black placeholder-gray-400 text-gray-950 h-16 focus-visible:outline-0",
            GENERAL_CONSTANTS.TYPOGRAPHY_STYLES["caption3"],

            className,
            {
              "font-[600] font-[outfitDigits] placeholder:font-[dana] placeholder:font-[200] -tracking-tighter":
                inputProps.type === "number",
            }
          )}
          {...inputProps}
        />
        {endAdornment}
      </div>
      {errorMessage && (
        <Paragraph variant="caption2" className="text-red-600">
          {errorMessage}
        </Paragraph>
      )}
    </div>
  );
};
