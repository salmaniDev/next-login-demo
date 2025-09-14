"use server"

import z from "zod"

const loginSchema = z.object({
    national_code: z.string().nonempty("کد ملی اجباری است"),
    password: z.string().nonempty("کلمه عبور اجباری است").min(8, { message: "رمز عبور حداقل ۸ کارکتر است" }),
    captcha: z.string().nonempty("کد کپچا اجباری است"),
    uuid: z.string()
})

export const loginAction = async (_prevState: unknown, formData: FormData) => {
    "use server"



    const result = loginSchema.safeParse(Object.fromEntries(formData))
    if (!result.success) {
        return {
            errors: result.error.flatten().fieldErrors
        }
    }

    const { captcha, national_code, password, uuid } = result.data

    const res = await fetch("https://api.namatsp.ir/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ captcha, national_code, password, uuid }),
    });

    if (res.status !== 200) {
        return
    }


    // redirect("/dashboard")
}