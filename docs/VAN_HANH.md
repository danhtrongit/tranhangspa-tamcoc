# Vận hành website Trần Hằng Spa

Phần 1 dành cho lễ tân và chủ spa. Phần 2 dành cho người cài đặt máy chủ.

---

# Phần 1. Dành cho spa

## Xem và trả lời lịch đặt

1. Mở `https://tranhangspatamcoc.com/admin` trên điện thoại, nhập mật khẩu. Máy nhớ đăng nhập 30 ngày. Nên thêm trang vào màn hình chính.
2. Lịch **Mới** có nền vàng, luôn nằm trên cùng. Tab "Hôm nay" cũng hiện lịch mới của những ngày sau để không bỏ sót.
3. Bấm **Nhắn xác nhận**: WhatsApp mở ra với tin nhắn viết sẵn bằng tiếng của khách. Đọc lại rồi bấm gửi. Tin này nói lịch đã được xác nhận, nên chỉ gửi khi spa nhận được khách.
4. Bấm **Đã xác nhận**. Khi khách tới, bấm **Đã đến**. Khách không tới thì bấm **Không đến**. Bấm nhầm thì bấm lại trạng thái đúng.

Trang tự cập nhật mỗi phút khi đang mở.

- **"Khách nhắn qua WhatsApp: tìm tin có mã TH-..."**: khách chọn đặt qua WhatsApp nên không để lại số. Mở WhatsApp của spa, tìm tin có mã đó. Nếu không thấy, khách chưa bấm gửi.
- **"Số này thiếu mã nước"**: chưa biết số thuộc nước nào nên không mở được WhatsApp. Thử bấm Gọi.
- **Ghi chú của spa, xoá lịch**: bấm dòng gạch chân có mã TH-... ở cuối mỗi lịch.
- **Tìm**: gõ tên (không cần dấu), mã hoặc số điện thoại.

## Tin báo Telegram

Mỗi lịch mới có một tin báo trong nhóm Telegram: mã, dịch vụ, giờ hẹn, số khách, giá. Tin **không có tên, số liên hệ hay ghi chú của khách**, vì website hứa với khách chỉ người của spa xem được và sẽ xoá sau 12 tháng. Mở trang quản lý để xem các thông tin đó. Cũng đừng chép chúng vào Telegram.

Tin ghi **"KHÁCH ĐANG CHỜ SPA LIÊN HỆ"** thì spa phải nhắn hoặc gọi cho khách trước: khách này không dùng WhatsApp trên website.

## Khi khách yêu cầu xoá dữ liệu

Tìm khách theo tên hoặc mã, bấm dòng có mã TH-..., bấm **Xoá vĩnh viễn lịch này**. Sau đó xoá cả tin nhắn WhatsApp hoặc email với khách, nếu khách muốn.

Website tự xoá lịch sau 12 tháng kể từ ngày hẹn, và xoá số liệu bấm nút sau 24 tháng.

## Số liệu

Trang **Số liệu** cho biết 7 hoặc 30 ngày qua có bao nhiêu lịch, khách bấm nút nào, đến từ đâu. Mục "Khách đến từ đâu" ghi dạng `google / cpc` là khách từ quảng cáo Google.

Số lần bấm không phải số khách: một người có thể bấm nhiều lần.

- **Tất cả lịch đặt (CSV)**: có tên và số điện thoại, đừng gửi ra ngoài. Nếu Excel dồn hết vào một cột: vào Dữ liệu > Từ Văn bản/CSV, chọn dấu phân cách là dấu phẩy. Dấu `'` trước số điện thoại là cố ý, để Excel không làm sai số.
- **CSV cho Google Ads**: chỉ gồm khách đã đồng ý cookie quảng cáo, đến từ quảng cáo và được bấm "Đã đến". Không có tên hay số điện thoại. Muốn dùng, trước hết tạo trong Google Ads một hành động chuyển đổi nhập từ lượt nhấp, tên đúng là `Khach den spa`, rồi tải file lên ở phần tải lên lượt chuyển đổi. Tải lên trong vòng 90 ngày từ lúc khách bấm quảng cáo.

---

# Phần 2. Dành cho người cài đặt

## Cảnh báo: phải có ổ lưu trữ bền

Mọi lịch đặt nằm trong thư mục `/data` của container. **Không gắn volume vào `/data` thì mỗi lần deploy lại là mất hết lịch.** File `docker-compose.yml` đã gắn sẵn volume `thspa-data`. Nếu dùng Coolify, Dokploy hay công cụ khác, tự thêm một persistent volume với đường dẫn `/data`.

- Không chạy `docker compose down -v`: lệnh này xoá volume.
- Nếu gắn một thư mục của máy chủ thay cho volume: `chown 1001:1001` thư mục đó, nếu không website không ghi được.
- Chỉ chạy một container. Không đặt `/data` trên ổ mạng (NFS).

## Biến môi trường

Chép `.env.example` thành `.env` rồi điền:

| Biến | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Có | Mật khẩu `/admin`, ít nhất 10 ký tự. Nên tạo bằng `openssl rand -hex 12`, tránh ký tự `$`, `#`, dấu nháy và khoảng trắng. Trống hoặc quá ngắn thì không ai đăng nhập được. Đổi mật khẩu sẽ đăng xuất mọi máy. |
| `SESSION_SECRET` | Nên có | Khoá ký cookie đăng nhập. Tạo bằng `openssl rand -hex 32`. Để trống thì website tự tạo một khoá ngẫu nhiên và giữ trong cơ sở dữ liệu. |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Nên có | Báo lịch mới qua Telegram. Trống thì không báo. |
| `NEXT_PUBLIC_GA_ID` | Không | Mã GA4 `G-XXXXXXXXXX`. Dùng lúc **build**, đổi xong phải build lại. |
| `TRUSTED_PROXY_HOPS` | Không | Số lớp proxy phía trước: `1` nếu chỉ có nginx, `2` nếu có Cloudflare rồi nginx. Sai số này thì giới hạn chống spam có thể chặn nhầm khách. |
| `DATA_DIR` | Không | Nơi lưu dữ liệu. Trong Docker là `/data`, khi chạy thử là `./data`. Chạy thẳng bằng Node thì **bắt buộc** đặt, xem mục dưới. |

## Deploy

```bash
cp .env.example .env        # lần đầu, rồi điền giá trị
docker compose up -d --build
docker compose ps           # phải thấy "healthy" sau khoảng 1 phút
curl http://127.0.0.1:3000/api/health   # {"ok":true}
```

Cập nhật bản mới: lấy code mới rồi chạy lại `docker compose up -d --build`. Dữ liệu trong volume được giữ và tự nâng cấp cấu trúc.

nginx phải có HTTPS (thiếu HTTPS thì không đăng nhập được `/admin`) và chuyển các header sau. Thiếu `Host` thì đăng nhập cũng lỗi:

```nginx
location / {
  proxy_pass http://127.0.0.1:3000;
  proxy_set_header Host $host;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

Sau lần deploy đầu: đặt thử một lịch trên website, xem lịch có hiện trong `/admin` và Telegram không, **deploy lại một lần nữa và kiểm tra lịch đó vẫn còn**, rồi xoá nó.

## Chạy thẳng bằng Node, không dùng Docker

```bash
npm ci && npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
HOSTNAME=127.0.0.1 PORT=3001 DATA_DIR=/duong-dan/co-dinh node .next/standalone/server.js
```

- **`DATA_DIR` phải là đường dẫn đầy đủ, nằm ngoài thư mục mã nguồn.** Không đặt thì lịch đặt nằm trong `.next/standalone/data` và **mất hết ở lần build sau**.
- Cần Node 22.13 trở lên. Các biến khác trong bảng trên đặt ở nơi khởi động website (systemd, pm2).
- nginx phải gửi `X-Forwarded-For` như trên. Thiếu nó thì mọi khách bị tính là một người: cả website chỉ nhận 12 lịch mỗi 10 phút và 5 lần thử đăng nhập mỗi 15 phút.

## Tạo bot Telegram

1. Trong Telegram, nhắn cho `@BotFather` lệnh `/newbot`, đặt tên. BotFather trả về token: đó là `TELEGRAM_BOT_TOKEN`.
2. Tạo một nhóm chỉ gồm người của spa, thêm bot vào nhóm, gửi một tin `/start` trong nhóm.
3. Mở `https://api.telegram.org/bot<TOKEN>/getUpdates` trong trình duyệt. Tìm `"chat":{"id":-100...`: số đó, kể cả dấu trừ, là `TELEGRAM_CHAT_ID`.
4. Điền hai giá trị vào `.env`, chạy `docker compose up -d`.

Không nhận được tin: xem `docker compose logs web`. `telegram: HTTP 401` là sai token, `HTTP 400` hoặc `403` là sai chat id hoặc bot không ở trong nhóm. Lịch vẫn được lưu dù Telegram lỗi.

## Sao lưu và khôi phục

Sao lưu (chạy được khi website đang hoạt động). Không chép thẳng file `spa.db`: dữ liệu mới nhất có thể còn ở file `spa.db-wal`.

```bash
docker compose exec web rm -f /data/backup.db
docker compose exec web node -e "new (require('node:sqlite').DatabaseSync)('/data/spa.db').exec(\"VACUUM INTO '/data/backup.db'\")"
docker compose cp web:/data/backup.db ./spa-$(date +%F).db
docker compose exec web rm -f /data/backup.db
```

Nên chạy mỗi ngày bằng cron, chép sang máy khác, và xoá bản cũ hơn 30 ngày vì trong đó có dữ liệu khách. Dòng `ExperimentalWarning: SQLite` là bình thường.

Khôi phục (thay `spa-2027-01-15.db` bằng tên file của bạn):

```bash
docker compose stop web
docker compose run --rm --no-deps --user root -v "$PWD:/restore:ro" web sh -c \
  "rm -f /data/spa.db /data/spa.db-wal /data/spa.db-shm && cp /restore/spa-2027-01-15.db /data/spa.db && chown 1001:1001 /data/spa.db"
docker compose up -d
```

Sau khi khôi phục, xoá lại những lịch mà khách từng yêu cầu xoá sau ngày sao lưu.

## Thêm GA4

1. Trong Google Analytics: Quản trị > Luồng dữ liệu > chọn website > chép Mã đo lường `G-XXXXXXXXXX`.
2. Điền vào `NEXT_PUBLIC_GA_ID` trong `.env`.
3. Chạy `docker compose up -d --build` (bắt buộc có `--build`).

## Chạy thử và kiểm tra trên máy lập trình

```bash
npm install
ADMIN_PASSWORD=mat-khau-thu npm run dev   # http://localhost:3000/admin
npm test                                  # cần Node 22.18 trở lên
```
