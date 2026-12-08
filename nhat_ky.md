# Nhật ký giao việc: màn hình việc theo trạng thái

## Mốc ban đầu

Trước phần A: `npm test` — tests 14, pass 4, fail 10. Commit khởi đầu lưu nguyên bộ tệp phát trước khi giao phần A.

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | c94a2e7 | Codex (Auto; người học xem diff trước khi nhận) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa hàm phần A. Ba test A và bốn test ban đầu qua; 7 lỗi còn lại thuộc B/C/D chưa làm. Kiểm thêm `done === true`, status có khoảng trắng/khác hoa thường, status không hợp lệ và mảng kết quả mới đều đạt. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa `src/filters.js` để hoàn thiện `filterByStatus(tasks, status)`. `all` trả mọi việc; `active` trả việc chưa xong; `done` trả việc đã xong. Xác định đã xong chỉ bằng `done === true`. Chuẩn hóa status bằng cách bỏ khoảng trắng hai đầu và không phân biệt chữ hoa thường. Status khác ba giá trị trên, kể cả thiếu, `null` hoặc số, phải trả mọi việc mà không báo lỗi. Luôn trả mảng mới và giữ nguyên thứ tự. Không sửa tệp khác, không thêm gói.
