# Trần Hằng Spa Tam Cốc: website

Website 5 thứ tiếng (en, vi, de, fr, es) giúp khách đang ở Tam Cốc xem giá, đọc đánh giá Google thật, tìm đường và đặt lịch. Kèm backend lưu lịch đặt và trang quản lý cho lễ tân.

Next.js 15 (App Router), React 19, TypeScript, Tailwind 3, SQLite có sẵn trong Node (`node:sqlite`, cần Node 22.13 trở lên).

## Chạy trên máy

```bash
npm install
ADMIN_PASSWORD=mat-khau-thu-nghiem npm run dev   # http://localhost:3000, quản lý ở /admin
npm test                                         # test tính giá, giờ, đặt lịch, đăng nhập
npm run build
```

Bản chạy ngoài tên miền thật không tải thẻ Google, nên bấm thử không làm sai số liệu Google Ads.

**Đưa lên máy chủ, sao lưu, Telegram, GA4, cách dùng /admin:** xem [docs/VAN_HANH.md](docs/VAN_HANH.md).

## Muốn sửa gì thì sửa ở đâu

| Nội dung | File |
| --- | --- |
| Giờ mở cửa, điện thoại, địa chỉ, số sao, mạng xã hội | `src/data/site.ts` |
| Dịch vụ và giá (đơn vị nghìn đồng, `300` là 300.000₫) | `src/data/services.ts` |
| Tên dịch vụ tiếng Đức, Pháp, Tây Ban Nha | `src/data/services.i18n.ts` |
| Ưu đãi 10%: mức giảm, số người của một nhóm, số khách tối đa (áp dụng cho mọi dịch vụ) | `src/data/offer.ts` |
| Đánh giá Google (ảnh chụp và nguyên văn) | `src/data/reviews.ts`, `public/images/google-reviews/` |
| Chữ trên web | `src/i18n/{en,vi,de,fr,es}.ts` |
| Màu, nút, cỡ chữ | `tailwind.config.ts`, `src/app/globals.css` |
| Mã Google Ads, GA4, sự kiện đo lường | `src/lib/analytics.ts` |

## Quy ước

- Google Ads đang trỏ tới `/en`, `/en/services` và các neo `#body #combos #foot #upper-body #hair-wash #facial #lashes-waxing #nails-hair #nails #head #booking #reviews #contact`. Không đổi tên các neo này.
- `/review` chuyển thẳng tới trang viết đánh giá Google, dùng để in mã QR.
- Đánh giá phải là đánh giá thật, chép nguyên văn. Không thêm đánh giá mẫu.
- Số trong `site.ts` phải khớp hồ sơ Google. Đổi số sao hoặc số đánh giá thì sửa cả `public/og.jpg` và phần `meta` trong `src/i18n`.
