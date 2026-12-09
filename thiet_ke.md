# Thiết kế và kết quả kiểm chứng

## Vì sao chọn việc này

Việc được chọn: **nhận đúng tên thành viên khi gõ báo cáo riêng** — bỏ khoảng trắng thừa, không phân biệt hoa/thường và dấu tiếng Việt.

Lý do chọn:

- Khác sáu việc đã có trong ngân hàng (Việc chưa giao, Tỷ lệ xong, Không có việc nào, ngày dạng 11/12/2026, đổi tên trường, thêm Ánh). Việc này sửa khâu nhận input, không thêm dữ liệu hay đổi nội dung báo cáo.
- Người dùng thật hay gõ `nam`, `Binh`, ` ha `; hiện tại cả ba đều bị từ chối dù người đó có trong nhóm. Đây là lỗi ở biên nhận tên, không phải thiếu dữ liệu.
- Kiểm được rõ ràng: ba lệnh mới **Chưa đạt** trên bản gốc và **Đạt** trên bản cuối; ba lệnh cũ cùng `npm test` đạt trên cả hai bản.
- Thay đổi nhỏ, khu trú ở `src/report.js` (11 dòng thêm/bớt, dưới giới hạn 40), không đụng dữ liệu, test cũ hay `package.json`.
- Có yếu tố đặc thù tiếng Việt (dấu, `đ/Đ`) nhưng tiêu chí vẫn xác định, không dựa vào phán đoán mờ.

## Cách hiểu khác đã loại

### 1. Giữ so khớp chính xác, coi `nam` là người khác

Loại vì đây chính là hành vi đang gây lỗi. Mục tiêu là tìm đúng người theo ý người gõ, không phải bắt người dùng nhớ đúng dấu và chữ hoa. Giữ cách này thì không có gì mới để kiểm.

### 2. Gõ tên lạ thì tự thêm người mới vào nhóm

Loại vì sẽ tạo dữ liệu không có thật, làm báo cáo chung thay đổi và không phân biệt được lỗi gõ với một thành viên mới. Việc này cũng vi phạm ràng buộc "không đổi dữ liệu". Tên lạ phải vẫn báo `Không có ai tên ... trong nhóm`.

### 3. Dùng so khớp mờ (fuzzy) để nhận cả viết tắt, tiền tố

Loại vì kết quả không xác định: `H` có thể là Hà, `B` có thể là Bình, và cùng một input có thể đổi kết quả khi thêm người. Tiêu chí "đúng người" sẽ không kiểm được bằng lệnh. Chuẩn hóa xác định (trim, hoa/thường, dấu) là đủ cho nhu cầu thực tế.

## Thiết kế thay đổi

Chỉ sửa `src/report.js`:

- Thêm `chuanTen(s)`: chuyển về chuỗi, chuẩn hóa NFD, bỏ các dấu kết hợp, thay `đ/Đ` bằng `d`, chuyển chữ thường và bỏ khoảng trắng đầu/cuối.
- Thêm `timTen(name)`: tìm trong `team` theo khóa đã chuẩn hóa và trả về tên chuẩn của nhóm.
- Sửa `personalReport`: tra tên bằng `timTen`; không thấy thì giữ nguyên thông báo với chuỗi người dùng gõ; thấy thì dùng tên chuẩn cho tiêu đề, số liệu và bộ lọc việc sắp đến hạn.

Vì sao làm như vậy:

- Chỉ đổi khâu tra tên, không đổi cách tính quá hạn, sắp đến hạn, thứ tự dòng hay định dạng ngày.
- Hiển thị tên chuẩn giúp đầu ra nhất quán với dữ liệu nhóm, không phụ thuộc kiểu gõ.
- `đ/Đ` phải xử lý riêng vì NFD không tách `đ` thành `d` cộng dấu.
- Không sửa `src/app.js` để giữ nguyên biên nhận tham số; toàn bộ logic hiển thị nằm ở `report.js`.
- Không dùng so khớp mờ để tránh đoán sai người và giữ tiêu chí kiểm chứng xác định.

Kết quả đo: `git diff --numstat` chỉ có `7 4 src/report.js` (7 thêm, 4 bớt, tổng 11 dòng); `git status --short` không in gì sau commit.

## Ba nguồn bằng chứng

1. **Test**: `npm test` ở cả hai bản đều ra 4 test, 4 pass, 0 fail; các tệp `test/*.test.js` cũ không bị sửa.
2. **Lệnh người dùng**: báo cáo chung `node src/app.js 2026-12-11` và báo cáo riêng `node src/app.js 2026-12-11 Nam` cho đầu ra giống hệt từng byte giữa hai bản; báo cáo chung khớp `ban_luu.txt`.
3. **Lịch sử và diff**: commit `8d99be2` chỉ đổi `src/report.js` với 7 dòng thêm, 4 dòng bớt; bản gốc là commit `73f5642` (worktree tách riêng), bản cuối là HEAD.

## Kết quả chạy từng lệnh

Đo trên Node v26.8.1, git 2.55.0.windows.5. Bản gốc là worktree của commit `73f5642`; bản cuối là commit `8d99be2`.

| Lệnh và mong đợi | Bản gốc | Bản cuối |
|---|---|---|
| `npm test` in `pass 4`, `fail 0` | Đạt | Đạt |
| `node src/app.js 2026-12-11` in `Tổng số việc: 7`, `Quá hạn: 4`, `- Chuẩn bị demo · Bình · 14/12` | Đạt | Đạt |
| `node src/app.js 2026-12-11 Nam` in `- Gửi báo cáo tuần · Nam · 09/12` | Đạt | Đạt |
| `node src/app.js 2026-12-11 nam` in `Báo cáo tuần của Nam đến` và `- Gửi báo cáo tuần · Nam · 09/12`, không in `Không có ai tên` | Chưa đạt — in `Không có ai tên nam trong nhóm` | Đạt |
| `node src/app.js 2026-12-11 "  ha  "` in `Báo cáo tuần của Hà đến`, không in `Không có ai tên` | Chưa đạt — in `Không có ai tên   ha   trong nhóm` | Đạt |
| `node src/app.js 2026-12-11 Binh` in `Báo cáo tuần của Bình đến` và `- Chuẩn bị demo · Bình · 14/12` | Chưa đạt — in `Không có ai tên Binh trong nhóm` | Đạt |
| `node src/app.js 2026-12-11 Tú` in `Không có ai tên Tú trong nhóm`, mã thoát 0 | Đạt | Đạt |
| **Tổng `node kiem_chung.js`** | **4/7, mã thoát 1** | **7/7, mã thoát 0** |
