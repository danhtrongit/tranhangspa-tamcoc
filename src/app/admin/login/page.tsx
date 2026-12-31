import { redirect } from "next/navigation";
import { MIN_PASSWORD, loginEnabled } from "@/server/auth";
import { isSignedIn } from "../session";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isSignedIn()) redirect("/admin");
  return (
    <main className="mx-auto max-w-sm px-5 py-12">
      <h1 className="h2 mb-6">Quản lý đặt lịch</h1>
      {loginEnabled() ? (
        <LoginForm />
      ) : (
        <p className="border-l-4 border-rug pl-4">
          Đăng nhập đang tắt vì máy chủ chưa có mật khẩu. Người cài đặt cần đặt biến <code>ADMIN_PASSWORD</code> (ít nhất {MIN_PASSWORD} ký
          tự) rồi khởi động lại website.
        </p>
      )}
    </main>
  );
}
