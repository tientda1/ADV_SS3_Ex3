## S1. Yêu cầu và lệnh kiểm chứng cho việc của riêng bạn

- Mức AI: AI-0 (tự chọn việc, tự viết yêu cầu và danh sách lệnh, tự làm; không nhờ AI)
- Mức: Sáng tạo (nâng cao, tùy chọn)
- Kiến thức: khung yêu cầu bốn phần, tiêu chí chạy được (Lesson 02); ba nguồn bằng chứng, chạy cả lệnh cũ (Lesson 04)

**Bối cảnh.** Một yêu cầu tốt cho biết thế nào là xong trước khi ai bắt tay làm. Cách thử: viết tiêu chí thành lệnh, chạy trên bản trước khi làm thì phải chưa đạt, làm xong chạy lại thì phải đạt. Nếu lệnh đạt ngay từ đầu, nó chưa kiểm được việc mới.

**Yêu cầu.** Tự chọn một việc nhỏ cho ứng dụng Todo, khác các việc đã có trong ngân hàng bài này (Việc chưa giao, Tỷ lệ xong, Không có việc nào, ngày dạng 11/12/2026, đổi tên trường, thêm Ánh).

- `yeu_cau.md`: bốn mục `## Mục tiêu`, `## Bối cảnh`, `## Ràng buộc`, `## Tiêu chí hoàn thành`, đạt bảng kiểm lại của Lesson 02.
- `kiem_chung.js`: mảng `checks` cùng dạng bài N2, từ 4 đến 8 lệnh, có `npm test` và ít nhất một lệnh cũ người dùng vẫn chạy.
- Tự làm việc đó trong repo `todo-s1`, commit; không sửa tệp test cũ; thay đổi trong `src/` không quá 40 dòng.
- `thiet_ke.md`: vì sao chọn việc này, ít nhất một cách hiểu khác đã loại và lý do, bảng kết quả chạy từng lệnh trên bản gốc và bản cuối.

**Đầu vào.** Trong `S1`, chạy `node tao_repo.js`: được `S1/todo-s1` (1 commit, có `ban_luu.txt`).

**Đầu ra.** `todo-s1`, `yeu_cau.md`, `kiem_chung.js`, `thiet_ke.md`. Ví dụ một dòng bảng:

| Lệnh và mong đợi | Bản gốc | Bản cuối |
|---|---|---|
| `node src/app.js 2026-12-11 Nam` có `- Gửi báo cáo tuần · Nam · 09/12` | Đạt | Đạt |

**Cách chấm.** Theo bảng tiêu chí bài Sáng tạo; giảng viên chạy danh sách của bạn trên bản gốc và bản cuối, cùng bộ kiểm không công bố.
