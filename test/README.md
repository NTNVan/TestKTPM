# Bài test 100 câu - Kiểm thử phần mềm

Ứng dụng static (HTML/CSS/JS) cho phép làm bài test 100 câu hỏi với đáp án ngắn.

Tính năng
- Hiển thị 100 câu hỏi.
- Nhập trả lời dạng text ngắn cho mỗi câu.
- Nộp bài để xem kết quả (hiển thị đúng/sai cho mỗi câu).
- Nếu trả lời sai, đáp án đúng hiển thị ngay bên dưới câu đó.
- Bấm "Bắt đầu / Làm lại" để xáo trộn thứ tự câu hỏi và làm lại.

Chạy ở local
1. Mở `index.html` trong trình duyệt (kéo file vào tab trình duyệt hoặc nhấp đôi).  
2. Hoặc dùng server tĩnh (khuyến nghị để tránh hạn chế CORS):

Trên Windows PowerShell (nếu có Python):

```powershell
# nếu Python 3 có sẵn
python -m http.server 8000; Start-Process http://localhost:8000
```

Hoặc dùng VS Code: mở thư mục và nhấn chuột phải `index.html` → "Open with Live Server" nếu bạn cài extension Live Server.

Ghi chú
- So sánh đáp án thực hiện bằng so sánh giản lược (bỏ dấu chấm, so sánh token). Một số câu trả lời ngắn khác cách viết vẫn có thể được coi là đúng nếu chứa từ khóa chính.
- Đây là một bản demo đơn giản; có thể bổ sung lưu trạng thái, đồng bộ hóa, và kiểm tra chặt chẽ hơn sau.

Liên hệ
- Nếu muốn tôi thêm tính năng: chấm điểm từng câu theo trọng số, export kết quả CSV, hoặc multi-choice UI, nói tôi biết.