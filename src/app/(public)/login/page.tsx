import { Header, LoginForm } from "@/components/pages/login";

export default function Login() {
  return (
    <div className="m-auto w-[600px] px-8 pb-5 pt-3 max-md:w-[90%] max-md:p-7 bg-white rounded-sm">
      <Header />
      <LoginForm />
    </div>
  );
}
