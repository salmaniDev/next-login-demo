import type { FC } from "react";
import { Button } from "./button";
import { Paragraph } from "./paragraph";

interface Props {
  setIsModalOpen: (value: boolean) => void;
}

export const LogoutModal: FC<Props> = ({ setIsModalOpen }) => {
  const handleLogOut = () => {};

  return (
    <div className="flex flex-col gap-5">
      <Paragraph component="h1">
        آیا اطمینان دارید که مایل به خروج از سامانه هستید؟
      </Paragraph>

      <div className="flex items-center justify-center gap-4">
        <Button onClick={handleLogOut} className="bg-primary-10 text-black h-8">
          بله
        </Button>
        <Button className="h-8" onClick={() => setIsModalOpen(false)}>
          خیر
        </Button>
      </div>
    </div>
  );
};
