import { cn } from "@/utils";
import type { FC, HTMLAttributes, PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  containerProps?: Omit<HTMLAttributes<HTMLElement>, "onClick">;
}

export const Modal: FC<Props> = ({
  isOpen,
  setIsOpen,
  children,
  containerProps,
}) => {
  if (!isOpen) return null;

  return (
    <div
      onClick={() => {
        setIsOpen(false);
      }}
      className="fixed top-0 right-0 bottom-0 left-0 z-50 bg-pale-100 flex items-center justify-center animate-fade animate-duration-300"
    >
      <div
        {...containerProps}
        onClick={(e) => e.stopPropagation()}
        className={cn(
          "max-w-[95%] max-h-[95%] overflow-auto rounded-lg bg-white p-4 animate-fade-up animate-duration-500 custom-scrollbar",
          containerProps?.className
        )}
      >
        {children}
      </div>
    </div>
  );
};
