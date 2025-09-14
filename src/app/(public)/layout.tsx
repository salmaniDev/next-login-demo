import { FC, PropsWithChildren } from "react";

const PublicLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="h-[100dvh] flex flex-col overflow-hidden animate-fade animate-duration-300 bg-natural-200">
      {children}
    </div>
  );
};

export default PublicLayout;
