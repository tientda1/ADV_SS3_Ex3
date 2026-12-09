# Yêu cầu: nhận đúng tên thành viên khi gõ báo cáo riêng

## Mục tiêu

Người dùng gõ tên một thành viên trong lệnh báo cáo riêng và nhận đúng báo cáo của người đó, kể cả khi tên gõ thiếu dấu, sai hoa/thường hoặc có khoảng trắng thừa; tên hiển thị trong báo cáo vẫn là tên chuẩn của nhóm.

## Bối cảnh

- Ứng dụng Todo in báo cáo tuần cho nhóm 4 người: An, Bình, Hà, Nam. Lệnh `node src/app.js 2026-12-11 Nam` in báo cáo riêng của Nam; bỏ tên thì in báo cáo chung.
- Hiện tại ứng dụng so tên chính xác từng ký tự. Vì vậy `nam`, `Binh`, ` ha ` đều trả về `Không có ai tên ... trong nhóm`, dù người đó có trong nhóm.
- Người dùng thường gõ tên không dấu, gõ chữ thường hoặc dán tên kèm khoảng trắng. Đây là lỗi ở bước nhận tên, không phải thiếu dữ liệu.
- Việc này chỉ sửa cách nhận tên; số việc, người phụ trách, cách tính quá hạn và nội dung báo cáo giữ nguyên.

## Ràng buộc

- Chỉ sửa mã trong `src/`, tổng cộng không quá 40 dòng thêm/bớt; không sửa các tệp `test/*.test.js` cũ, `package.json`, `src/tasks.js`, `src/team.js`, `ban_luu.txt`.
- Không thêm thư viện; chỉ dùng Node 18 trở lên, chạy được trên Windows và Linux.
- Không đổi đầu ra của báo cáo chung và của báo cáo riêng khi gõ đúng tên.
- Không đổi cách tính quá hạn, sắp đến hạn, thứ tự dòng và định dạng ngày.
- Chuẩn hóa xác định: bỏ khoảng trắng đầu/cuối, không phân biệt hoa/thường, không phân biệt dấu tiếng Việt; không dùng so khớp mờ, viết tắt hay tự thêm người mới.
- Tên không có trong nhóm vẫn in `Không có ai tên <chuỗi người dùng gõ> trong nhóm` và thoát với mã 0 như trước.
- Mọi thay đổi phải được commit trong repo `todo-s1`; kết thúc không còn thay đổi chưa commit.

## Tiêu chí hoàn thành

Mỗi tiêu chí dưới đây kiểm được bằng một lệnh. Cột "Bản gốc" ghi kết quả trước khi làm; các mục "Chưa đạt" là phần việc mới.

| # | Lệnh và mong đợi | Bản gốc |
|---|---|---|
| 1 | `npm test` in `pass 4`, `fail 0` | Đạt |
| 2 | `node src/app.js 2026-12-11` vẫn in `Tổng số việc: 7`, `Quá hạn: 4` và `- Chuẩn bị demo · Bình · 14/12` | Đạt |
| 3 | `node src/app.js 2026-12-11 Nam` vẫn in `- Gửi báo cáo tuần · Nam · 09/12` | Đạt |
| 4 | `node src/app.js 2026-12-11 nam` in `Báo cáo tuần của Nam đến` và `- Gửi báo cáo tuần · Nam · 09/12`, không in `Không có ai tên` | Chưa đạt |
| 5 | `node src/app.js 2026-12-11 "  ha  "` in `Báo cáo tuần của Hà đến`, không in `Không có ai tên` | Chưa đạt |
| 6 | `node src/app.js 2026-12-11 Binh` in `Báo cáo tuần của Bình đến` và `- Chuẩn bị demo · Bình · 14/12` | Chưa đạt |
| 7 | `node src/app.js 2026-12-11 Tú` vẫn in `Không có ai tên Tú trong nhóm`, mã thoát 0 | Đạt |

Ngoài đầu ra, bản cuối còn phải thỏa: `git diff --numstat` chỉ có `src/report.js` với tổng số dòng thêm + bớt không quá 40, và `git status --short` không in gì.

### Bảng kiểm lại Lesson 02

| Mục kiểm | Kết quả | Bằng chứng |
|---|---|---|
| Mục tiêu nêu kết quả người dùng thấy, không nêu cách cài đặt | Đạt | Mục "Mục tiêu" chỉ nói hành vi nhận tên và hiển thị |
| Bối cảnh đủ người dùng, thời điểm, hiện trạng và lý do | Đạt | Nêu lệnh cụ thể, 4 thành viên, 3 kiểu gõ sai và nguyên nhân |
| Ràng buộc nêu phạm vi tệp, giới hạn dòng, điều cấm và môi trường | Đạt | Giới hạn `src/` ≤ 40 dòng, không sửa test cũ, không thêm thư viện |
| Tiêu chí viết thành lệnh, có đầu ra mong đợi rõ ràng | Đạt | 7 lệnh trong bảng trên và trong `kiem_chung.js` |
| Có tiêu chí hồi quy cho hành vi cũ | Đạt | Mục 1, 2, 3, 7 |
| Có tiêu chí mới chưa đạt trên bản gốc | Đạt | Mục 4, 5, 6 |
| Không dùng từ mơ hồ; không mâu thuẫn giữa các tiêu chí | Đạt | Tên lạ vẫn báo lỗi; tên đúng giữ nguyên đầu ra |
