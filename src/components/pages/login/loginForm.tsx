"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { useQuery } from "@tanstack/react-query";

import { Button, Input, Loading, Paragraph } from "@/components/ui";
import { GENERAL_CONSTANTS } from "@/constants";
import { loginAction } from "@/actions/actions";

export const LoginForm = () => {
  const [state, formAction] = useActionState(loginAction, undefined);

  const fetchCaptcha = async () => {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

    const res = await fetch(`${API_BASE_URL}captcha`, {
      method: "post",
    });

    const json = await res.json();

    return json;
  };

  const { data, refetch, isFetching } = useQuery({
    queryKey: ["captcha"],
    queryFn: fetchCaptcha,
    refetchOnWindowFocus: false,
  });

  return (
    <form action={formAction}>
      <div className="flex flex-col gap-5">
        {GENERAL_CONSTANTS.LOGIN_FORM_INPUTS.map((input) => {
          return (
            <Input
              key={input.name}
              type={input.type}
              name={input.name}
              placeholder={input.placeholder}
              label={input.label}
              isRequired={input.isRequired}
              errorMessage={state?.errors?.[input.name]?.[0]}
            />
          );
        })}

        <Input
          name="captcha"
          placeholder="کد کپچا"
          type="number"
          label="کد کپچا"
          isRequired
          errorMessage={state?.errors?.captcha?.[0]}
          endAdornment={
            <div className="cursor-pointer" onClick={() => refetch()}>
              <Paragraph className="bg-[#ebebeb] rounded-sm w-18 h-10 flex items-center justify-center font-[outfitDigits] font-[600]">
                {isFetching ? <Loading.TreeDots /> : data.captcha}
              </Paragraph>
            </div>
          }
        />

        <Input
          containerProps={{
            className: "absolute",
          }}
          inputParent={{
            className: "border-0",
          }}
          className="border-0 bg-white"
          type="hidden"
          value={data?.uuid || ""}
          name="uuid"
        />

        <SubmitButton />
      </div>
    </form>
  );
};

const SubmitButton = () => {
  const { pending } = useFormStatus();

  return (
    <Button
      disabled={pending}
      isLoading={pending}
      type="submit"
      className="w-full mt-7 h-[60px]"
    >
      ورود
    </Button>
  );
};
