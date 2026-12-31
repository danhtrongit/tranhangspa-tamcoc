"use client";

/** Also shown when a page left open meets a new version of the website: a reload fixes it. */
export default function AdminError() {
  return (
    <main className="mx-auto max-w-sm px-5 py-12">
      <h1 className="h2">Có lỗi</h1>
      <p className="my-4">Trang chưa tải được. Hãy tải lại. Nếu vẫn lỗi, báo người quản lý website.</p>
      <button className="btn-book" onClick={() => location.reload()}>Tải lại</button>
    </main>
  );
}
