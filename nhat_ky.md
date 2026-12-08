# Nhật ký giao việc: màn hình việc theo trạng thái

## Mốc ban đầu

Trước phần A: `npm test` — tests 14, pass 4, fail 10. Commit khởi đầu lưu nguyên bộ tệp phát trước khi giao phần A.

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | c94a2e7 | Codex (Auto; người học xem diff trước khi nhận) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ sửa hàm phần A. Ba test A và bốn test ban đầu qua; 7 lỗi còn lại thuộc B/C/D chưa làm. Kiểm thêm `done === true`, status có khoảng trắng/khác hoa thường, status không hợp lệ và mảng kết quả mới đều đạt. |
| 2 | B | d7841b1 | Codex (Auto; người học xem diff trước khi nhận) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Hai test B qua; 5 lỗi còn lại thuộc C/D. Kiểm thêm ngày hiện tại, assignee có khoảng trắng/trống, `done: 1`, hạn trống và `now` không hợp lệ đều đạt. Diff chỉ sửa tệp phần B. |
| 3 | C | 659dd99 | Codex (Auto; người học xem diff trước khi nhận) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Ba test C qua; hai lỗi còn lại thuộc phần D. Kiểm thêm tiêu đề trim, không chuỗi, rỗng, dài hơn 60 ký tự và việc danh sách gốc không bị đổi. Diff chỉ sửa tệp phần C. |
| - | D | caedf3d | Codex (Auto; theo yêu cầu mới của người học) | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Hai test D qua; kiểm thêm tên thẻ có khoảng trắng/khác hoa thường, trạng thái không hợp lệ và số lượng dựa trên `done === true`. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Chỉ sửa `src/filters.js` để hoàn thiện `filterByStatus(tasks, status)`. `all` trả mọi việc; `active` trả việc chưa xong; `done` trả việc đã xong. Xác định đã xong chỉ bằng `done === true`. Chuẩn hóa status bằng cách bỏ khoảng trắng hai đầu và không phân biệt chữ hoa thường. Status khác ba giá trị trên, kể cả thiếu, `null` hoặc số, phải trả mọi việc mà không báo lỗi. Luôn trả mảng mới và giữ nguyên thứ tự. Không sửa tệp khác, không thêm gói.

### Lượt 2

Chỉ sửa `src/report.js` để hoàn thiện `countOverdueByAssignee(tasks, now)`. Chỉ tính việc chưa xong (`done !== true`) có due hợp lệ dạng `YYYY-MM-DD` trước ngày lịch địa phương của `now`; hạn hôm nay hoặc trống không tính. Gộp tên assignee sau khi bỏ khoảng trắng; tên thiếu/rỗng tính là `Chưa giao`. Chỉ trả các tên có số việc quá hạn; nếu không có thì trả `{}`. Nếu `now` không phải Date hợp lệ, ném `Error('Thời điểm không hợp lệ')`. Không đổi dữ liệu đầu vào, không sửa tệp khác, không thêm gói.

### Lượt 3

Chỉ sửa `src/tasks.js` để hoàn thiện `renameTask(list, id, newTitle)`. Tiêu đề phải là chuỗi không rỗng sau khi trim, tối đa 60 ký tự sau trim; nếu không đúng thì ném các lỗi `Tiêu đề phải là chuỗi khác rỗng` hoặc `Tiêu đề tối đa 60 ký tự`. Nếu mã không có thì ném `Không có việc ${id}`. Trả danh sách mới với tiêu đề đã trim ở đúng việc đó, giữ các trường khác và không sửa danh sách gốc. Không sửa tệp khác, không thêm gói.
