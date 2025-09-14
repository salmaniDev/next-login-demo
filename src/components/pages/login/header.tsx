import type { FC } from "react";

import MainLogo from "@/assets/images/main-logo.png";
import { Paragraph } from "@/components/ui";
import Image from "next/image";

export const Header: FC = () => {
  return (
    <div className="flex items-center justify-center flex-col gap-6 mb-2">
      <div className="size-24 rounded-full flex items-center justify-center bg-gray-50">
        <Image src={MainLogo} alt="logo" className="w-[71px] animate-jump-in" />
      </div>
      <div className="flex flex-col items-center gap-2">
        <Paragraph className="text-gray-500" variant="body2">
          نوین معتمد اقتصاد ایرانیان
        </Paragraph>

        <Paragraph variant="body2">ورود به حساب کاربری</Paragraph>
      </div>
    </div>
  );
};
