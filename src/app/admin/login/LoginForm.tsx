"use client";

import { useActionState } from "react";
import { login } from "../actions";

export default function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action}>
      {/* lets the phone save the password under a name */}
      <input type="text" name="username" defaultValue="Tran Hang Spa" autoComplete="username" readOnly hidden />
      <label className="label" htmlFor="password">Mật khẩu</label>
      <input id="password" name="password" type="password" className="field" autoComplete="current-password" required aria-describedby="login-error" />
      <p id="login-error" role="alert" className="mt-2 font-semibold text-rug">{error}</p>
      <button className="btn-book mt-4 w-full" disabled={pending}>{pending ? "Đang vào…" : "Đăng nhập"}</button>
    </form>
  );
}
