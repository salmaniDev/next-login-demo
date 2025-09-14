import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const serverFetch = async (url: string, init?: RequestInit) => {
    const cookiesStore = await cookies()
    const token = cookiesStore.get("token")?.value;

    const headers = {
        ...(init?.headers || {}),
        ...(token && { Authorization: `Bearer ${token}` }),
    };

    const finalURL = url.startsWith("http") ? url : `${API_BASE_URL}${url}`

    const res = await fetch(finalURL, { ...init, headers, cache: "no-store" });

    if (res.status === 401) {
        redirect("/login");
    }

    return res;

}