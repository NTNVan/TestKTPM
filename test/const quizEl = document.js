const quizEl = document.getElementById('quiz');
const questionEl = document.getElementById('question');
const answerEl = document.getElementById('answer');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const progressEl = document.getElementById('progress');

const resultEl = document.getElementById('result');
const summaryEl = document.getElementById('summary');
const detailsEl = document.getElementById('details');
const retryBtn = document.getElementById('retryBtn');

let questions = [
	{ id:1, q:"Câu 1: Kỹ năng quan trọng nhất trong môn Kiểm thử phần mềm là gì?", a:"Kỹ năng phân tích yêu cầu và thiết kế test case logic. Ví dụ: xác định điều kiện đầu vào hợp lệ và bất hợp lệ."},
	{ id:2, q:"Câu 2: Ứng dụng di động tốn pin thuộc loại kiểm thử nào?", a:"Là kiểm thử hiệu năng (Performance/Power Testing). Ví dụ: Dùng Android Profiler hoặc Battery Historian để đo điện năng."},
	{ id:3, q:"Câu 3: Áp dụng phân tích giá trị biên cho tính cước taxi.", a:"Kiểm tra tại các điểm biên: 1 km, 2 km, 10 km, 11 km. Vì lỗi thường xuất hiện tại ranh giới giữa các mức giá."},
	{ id:4, q:"Câu 4: Tại sao 100% bao phủ câu lệnh chưa đủ phát hiện lỗi?", a:"Vì chỉ đảm bảo chạy hết lệnh, chưa bao phủ tất cả nhánh và điều kiện logic. Lỗi có thể ẩn trong các điều kiện rẽ nhánh chưa được kiểm thử."},
	{ id:5, q:"Câu 5: Website hiển thị sai trên điện thoại thuộc loại kiểm thử nào?", a:"Là kiểm thử giao diện và khả năng sử dụng (Usability/Responsive Testing). Giải pháp: thiết kế giao diện responsive bằng CSS media queries."},
	{ id:6, q:"Câu 6: Phân vùng tương đương cho từ khóa (3–50 ký tự) và khoảng giá.", a:"- Từ khóa: <3 (không hợp lệ), 3–50 (hợp lệ), >50 (không hợp lệ).\n- Giá: [<100k], [100–500k], [>500k]."},
	{ id:7, q:"Câu 7: Dev nói 'đó là tính năng, không phải lỗi', bạn xử lý thế nào?", a:"Dựa vào tài liệu yêu cầu hoặc đặc tả để chứng minh. Trao đổi rõ ràng với dev và BA để thống nhất hiểu đúng."},
	{ id:8, q:"Câu 8: Phân biệt Website và Web Application.", a:"Website chủ yếu hiển thị thông tin tĩnh; Web Application có chức năng tương tác, xử lý dữ liệu. Ví dụ: Báo điện tử vs. hệ thống đặt vé."},
	{ id:9, q:"Câu 9: Tại sao cần kiểm tra thông báo lỗi người dùng?", a:"Giúp người dùng hiểu nguyên nhân lỗi và cách khắc phục. Tăng trải nghiệm và tính dễ sử dụng của phần mềm."},
	{ id:10, q:"Câu 10: Thành phần nào cần kiểm thử khi kiểm thử chức năng website?", a:"Kiểm tra form nhập liệu, nút bấm, liên kết, xử lý logic và lưu trữ dữ liệu."},
	{ id:11, q:"Câu 11: Mục đích của kiểm thử hiệu suất là gì?", a:"Đánh giá tốc độ, độ ổn định và khả năng chịu tải của hệ thống. Ví dụ: Dùng JMeter để kiểm tra số lượng người truy cập đồng thời."},
	{ id:12, q:"Câu 12: Ba đặc điểm của một tester giỏi là gì?", a:"Tỉ mỉ, tư duy phản biện và giao tiếp tốt. Giúp phát hiện lỗi ẩn và phối hợp hiệu quả với nhóm phát triển."},
	{ id:13, q:"Câu 13: Kiểm thử vòng lặp hiệu quả nên chọn giá trị n nào?", a:"n = 0, 1, 2, n–1, n. Bao phủ các trường hợp không lặp, một lần và nhiều lần."},
	{ id:14, q:"Câu 14: Khi review Test Plan, cần kiểm tra những gì?", a:"Kiểm tra mục tiêu, phạm vi, tài nguyên, rủi ro, tiêu chí bắt đầu/kết thúc. Đảm bảo kế hoạch kiểm thử đầy đủ và thực tế."},
	{ id:15, q:"Câu 15: Mục đích của kiểm thử hồi phục (Recovery Testing).", a:"Kiểm tra khả năng hệ thống khôi phục sau sự cố. Ví dụ: rút dây mạng giữa lúc giao dịch rồi kết nối lại xem hệ thống xử lý ra sao."},
	{ id:16, q:"Câu 16: Kỹ thuật đoán lỗi (Error Guessing) là gì?", a:"Dựa vào kinh nghiệm tester để đoán nơi có lỗi tiềm ẩn. Phụ thuộc nhiều vào trực giác và hiểu biết về hệ thống."},
	{ id:17, q:"Câu 17: Khi nào nên tự động hóa kiểm thử?", a:"Khi kiểm thử lặp đi lặp lại hoặc cần độ chính xác cao. Ví dụ: Regression test sau mỗi lần cập nhật phiên bản."},
	{ id:18, q:"Câu 18: Ba vai trò chính trong buổi Inspection.", a:"Moderator (điều phối), Author (tác giả), Recorder (ghi biên bản)."},
	{ id:19, q:"Câu 19: Tại sao kiểm thử giá trị biên quan trọng?", a:"Vì lỗi thường xảy ra tại ranh giới dữ liệu. Kiểm tra tại điểm min, max, min±1, max±1 giúp phát hiện lỗi dễ dàng."},
	{ id:20, q:"Câu 20: Ba thách thức khi kiểm thử trên thiết bị di động.", a:"Đa dạng hệ điều hành, kích thước màn hình, và hiệu năng thiết bị thấp. Ví dụ: Ứng dụng chạy chậm trên máy cấu hình yếu."},
	{ id:21, q:"Câu 21: Vai trò của công cụ phân tích tĩnh trong việc cải thiện chất lượng phần mềm?", a:"Phát hiện lỗi sớm trong mã nguồn trước khi chạy chương trình. Ví dụ: phát hiện biến chưa dùng hoặc mã không bao giờ được thực thi (dead code)."},
	{ id:22, q:"Câu 22: Nếu test case đạt 100% bao phủ nhánh, có chắc tìm ra hết lỗi không?", a:"Không, vì có thể còn lỗi logic hoặc lỗi ở các điều kiện phức tạp chưa được phát hiện."},
	{ id:23, q:"Câu 23: Khi review code dài 100 dòng, nên nhận xét gì?", a:"Cần chia nhỏ hàm để dễ bảo trì, dễ test và tuân thủ nguyên tắc SRP (Single Responsibility Principle)."},
	{ id:24, q:"Câu 24: Chiến lược tích hợp Big Bang là gì và rủi ro lớn nhất?", a:"Tích hợp tất cả module cùng lúc, rủi ro là khó xác định nguồn gốc lỗi khi hệ thống không hoạt động đúng."},
	{ id:25, q:"Câu 25: So sánh bảng quyết định đầu vào giới hạn và mở rộng.", a:"Limited entry kiểm tra ít điều kiện, còn extended entry bao phủ nhiều tổ hợp đầu vào hơn, phát hiện nhiều lỗi hơn."},
	{ id:26, q:"Câu 26: Tại sao kiểm thử an toàn và hiệu suất quan trọng với ứng dụng ngân hàng?", a:"Vì liên quan đến tiền và dữ liệu cá nhân. Cần bảo mật, xử lý nhanh và ổn định."},
	{ id:27, q:"Câu 27: Tại sao kiểm thử bảo mật quan trọng với ứng dụng web?", a:"Ứng dụng web dễ bị tấn công (SQLi, XSS). Phải kiểm tra lỗ hổng trước khi triển khai."},
	{ id:28, q:"Câu 28: Phân biệt Smoke Testing và Sanity Testing.", a:"Smoke test: kiểm tra nhanh xem hệ thống có hoạt động không. Sanity test: kiểm tra sâu một phần nhỏ sau khi fix bug."},
	{ id:29, q:"Câu 29: Giải thích nguyên tắc 'Testing shows presence of bugs, not their absence'.", a:"Kiểm thử chỉ chứng minh có lỗi, không thể chứng minh phần mềm hoàn toàn không lỗi."},
	{ id:30, q:"Câu 30: Tại sao checklist quan trọng trong buổi đánh giá?", a:"Giúp đảm bảo quy trình review nhất quán và không bỏ sót điểm cần kiểm tra."},
	{ id:31, q:"Câu 31: Bao phủ điều kiện (Condition Coverage) cho if(x>10 and y<100)?", a:"Cần test 4 trường hợp: (x=11,y=99), (x=9,y=99), (x=11,y=101), (x=9,y=101)."},
	{ id:32, q:"Câu 32: Kiểm thử tĩnh là gì và lợi ích của nó?", a:"Là kiểm thử không chạy chương trình, như review hoặc phân tích mã. Giúp phát hiện lỗi sớm, tiết kiệm chi phí."},
	{ id:33, q:"Câu 33: Kiểm thử hồi quy là gì và tại sao quan trọng?", a:"Kiểm thử lại sau khi sửa lỗi hoặc thêm tính năng để đảm bảo không phát sinh lỗi mới."},
	{ id:34, q:"Câu 34: Làm sao trưởng nhóm đảm bảo chất lượng test case?", a:"Review định kỳ, đưa ra tiêu chí viết test case rõ ràng, và tổ chức peer review trong nhóm."},
	{ id:35, q:"Câu 35: Tại sao review tập trung vào phát hiện khiếm khuyết thay vì chỉ trích tác giả?", a:"Giúp tạo môi trường tích cực, tăng hiệu quả phát hiện lỗi và cải thiện tinh thần nhóm."},
	{ id:36, q:"Câu 36: Kiểm thử chức năng 'Đăng nhập bằng Facebook' cần lưu ý gì?", a:"Kiểm tra kết nối API, quyền truy cập dữ liệu người dùng và xử lý lỗi khi người dùng từ chối quyền."},
	{ id:37, q:"Câu 37: Kiểm thử khả năng tương thích cho ứng dụng web là gì?", a:"Kiểm tra khả năng hoạt động trên các trình duyệt, hệ điều hành và độ phân giải khác nhau."},
	{ id:38, q:"Câu 38: Nếu tự động hóa kiểm thử web, chọn công cụ nào và vì sao?", a:"Selenium vì hỗ trợ nhiều ngôn ngữ, trình duyệt và tích hợp CI/CD dễ dàng."},
	{ id:39, q:"Câu 39: Người dùng nhập 30/02/2023 khiến hệ thống treo. Phân tích lỗi?", a:"Error: dev quên xử lý ngày không hợp lệ. Fault: logic sai trong mã. Failure: người dùng thấy app treo."},
	{ id:40, q:"Câu 40: Các trường hợp cần kiểm tra khi test form đăng ký web?", a:"Kiểm tra dữ liệu hợp lệ/không hợp lệ, bỏ trống, ký tự đặc biệt, độ dài tối đa, trùng lặp. Ví dụ: email sai định dạng."},
	{ id:41, q:"Câu 41: Kịch bản kiểm thử bảo mật cho đăng nhập web.", a:"Kiểm tra SQL Injection, brute-force, XSS và session timeout. Ví dụ: nhập ' OR '1'='1' để kiểm tra SQLi."},
	{ id:42, q:"Câu 42: Trình bày 4 cấp độ kiểm thử chính theo mô hình chữ V.", a:"Gồm: Unit Test, Integration Test, System Test, và Acceptance Test."},
	{ id:43, q:"Câu 43: Kịch bản kiểm thử giỏ hàng của trang thương mại điện tử.", a:"Thêm, cập nhật, xóa sản phẩm, và thanh toán. Ví dụ: kiểm tra tổng tiền cập nhật đúng khi thay đổi số lượng."},
	{ id:44, q:"Câu 44: Ba loại khiếm khuyết công cụ phân tích tĩnh có thể phát hiện.", a:"Phát hiện biến chưa sử dụng, mã unreachable, và lỗi cú pháp."},
	{ id:45, q:"Câu 45: Vai trò của Moderator trong Inspection và tại sao không nên là tác giả?", a:"Moderator điều phối, giữ buổi review trung lập và hiệu quả. Nếu là tác giả sẽ mất tính khách quan."},
	{ id:46, q:"Câu 46: Khác biệt vai trò tester trong mô hình Waterfall và Agile.", a:"Waterfall: tester làm sau dev; Agile: tester tham gia sớm, kiểm thử liên tục từng sprint."},
	{ id:47, q:"Câu 47: Kịch bản kiểm thử cho thông báo đẩy trong ứng dụng mạng xã hội.", a:"Kiểm tra gửi đúng người, hiển thị đúng nội dung và hoạt động cả khi ứng dụng đang nền."},
	{ id:48, q:"Câu 48: Loại hình kiểm thử đặc thù cần chú trọng cho ứng dụng bản đồ di động.", a:"Kiểm thử GPS, mạng yếu, hiệu năng và gián đoạn. Ví dụ: kiểm tra dẫn đường khi mất tín hiệu GPS."},
	{ id:49, q:"Câu 49: Giá trị cần kiểm tra bằng Boundary Value Analysis cho tuổi 18–60.", a:"17, 18, 19, 59, 60, 61 để bao phủ các giá trị biên."},
	{ id:50, q:"Câu 50: Chỉ số mã (Code Metrics) là gì?", a:"Là thông số đo độ phức tạp, chất lượng mã. Ví dụ: Cyclomatic Complexity cho biết số đường đi độc lập."},
	{ id:51, q:"Câu 51: Tầm quan trọng của cập nhật kiến thức mới trong kiểm thử phần mềm.", a:"Công nghệ và công cụ thay đổi nhanh, cần học liên tục qua blog, khóa học, cộng đồng QA."},
	{ id:52, q:"Câu 52: Chiến lược kiểm thử kết hợp kỹ thuật hộp đen cho tìm kiếm nâng cao.", a:"Kết hợp Phân vùng tương đương và Bảng quyết định để bao phủ tổ hợp đầu vào. Giúp giảm test trùng lặp."},
	{ id:53, q:"Câu 53: Trường hợp ưu tiên khi kiểm thử vòng lặp đơn giản.", a:"Test 0, 1, nhiều lần và giới hạn tối đa để phát hiện lỗi logic vòng lặp."},
	{ id:54, q:"Câu 54: Cyclomatic Complexity là gì và ý nghĩa.", a:"Là số lượng đường đi độc lập trong mã. Giá trị cao → mã phức tạp, cần nhiều test case."},
	{ id:55, q:"Câu 55: Tổ chức và quản lý test case trong dự án lớn thế nào?", a:"Phân nhóm theo module, dùng ID, ma trận truy vết, và công cụ quản lý như Jira hoặc TestLink."},
	{ id:56, q:"Câu 56: Chiến lược tích hợp Sandwich là gì?", a:"Kết hợp ưu điểm của Top-Down và Bottom-Up, kiểm thử song song cả trên và dưới."},
	{ id:57, q:"Câu 57: Tại sao phần mềm kém chất lượng là rào cản kinh tế?", a:"Gây gián đoạn dịch vụ, mất uy tín và chi phí sửa lỗi lớn. Ví dụ: lỗi hệ thống thanh toán trực tuyến."},
	{ id:58, q:"Câu 58: Ba loại khiếm khuyết có thể gặp trong tài liệu yêu cầu.", a:"Yêu cầu mơ hồ, thiếu thông tin, hoặc mâu thuẫn giữa các phần."},
	{ id:59, q:"Câu 59: Vai trò của Stub và Driver trong kiểm thử tích hợp.", a:"Stub mô phỏng module con, Driver mô phỏng module cha để kiểm thử từng phần riêng biệt."},
	{ id:60, q:"Câu 60: Sau khi dev báo fix lỗi giỏ hàng, test cần làm gì?", a:"Thực hiện kiểm thử hồi quy để đảm bảo sửa lỗi không ảnh hưởng tính năng khác."},
	{ id:61, q:"Câu 61: Phát triển hướng kiểm thử (TDD) là gì?", a:"Là quy trình viết test trước khi viết mã. Giúp đảm bảo code luôn đáp ứng yêu cầu và giảm lỗi phát sinh."},
	{ id:62, q:"Câu 62: Kỹ thuật Phân vùng tương đương là gì?", a:"Chia dữ liệu thành nhóm hợp lệ và không hợp lệ để giảm số test case. Ví dụ: tuổi <18, 18–60, >60."},
	{ id:63, q:"Câu 63: Phân biệt Kiểm thử Alpha và Beta.", a:"Alpha: thực hiện nội bộ; Beta: người dùng thật trải nghiệm trước khi phát hành."},
	{ id:64, q:"Câu 64: Lợi ích của tự động hóa kiểm thử trong dự án phần mềm.", a:"Tiết kiệm thời gian, tăng độ chính xác và tái sử dụng test case. Ví dụ: regression test lặp lại nhiều lần."},
	{ id:65, q:"Câu 65: Kiểm thử đơn vị là gì và ai thực hiện?", a:"Kiểm thử từng hàm nhỏ, thường do lập trình viên thực hiện bằng JUnit hoặc NUnit."},
	{ id:66, q:"Câu 66: Kiểm thử hộp đen dựa vào tài liệu nào?", a:"Dựa vào yêu cầu hoặc đặc tả chức năng, không cần xem mã nguồn."},
	{ id:67, q:"Câu 67: Tại sao kiểm thử vòng lặp lồng nhau nên theo hướng từ trong ra ngoài?", a:"Giúp cô lập lỗi và giảm số lượng test cần chạy, kiểm soát logic từng lớp lặp hiệu quả."},
	{ id:68, q:"Câu 68: Tại sao chi phí sửa lỗi sau khi phát hành cao hơn khi phát hiện sớm?", a:"Vì khi lỗi lan sang nhiều module và người dùng đã sử dụng, việc khắc phục tốn thời gian và chi phí hỗ trợ."},
	{ id:69, q:"Câu 69: Tại sao cảnh báo 'Variable declared but never used' là khiếm khuyết?", a:"Vì gây lãng phí bộ nhớ, làm mã khó đọc và có thể ẩn lỗi logic."},
	{ id:70, q:"Câu 70: Thiết kế 4 test case cho username (6–20 ký tự, không ký tự đặc biệt, duy nhất).", a:"1) <6 ký tự, 2) chứa ký tự đặc biệt, 3) trùng username, 4) hợp lệ 8 ký tự."},
	{ id:71, q:"Câu 71: Phân biệt ứng dụng Native, Web, và Hybrid.", a:"Native: viết riêng cho hệ điều hành; Web: chạy trên trình duyệt; Hybrid: kết hợp công nghệ web trong vỏ native."},
	{ id:72, q:"Câu 72: Sử dụng bảng quyết định để kiểm thử chức năng xuất báo cáo.", a:"3 biến đầu vào → định dạng (PDF/Excel), thời gian (ngày/tuần/tháng), tùy chọn biểu đồ (có/không) → 2×3×2=12 tổ hợp test."},
	{ id:73, q:"Câu 73: So sánh thách thức kiểm thử ứng dụng Native và Hybrid.", a:"Native: tối ưu hiệu năng, cần nhiều thiết bị thật; Hybrid: tương thích đa nền tảng nhưng dễ lỗi giao diện."},
	{ id:74, q:"Câu 74: Tại sao nên kiểm thử trên thiết bị thật thay vì giả lập?", a:"Vì thiết bị thật thể hiện chính xác về tốc độ, cảm ứng, camera và tiêu thụ năng lượng."},
	{ id:75, q:"Câu 75: Mục tiêu của Kiểm thử đường dẫn cơ sở (Basis Path Testing).", a:"Đảm bảo bao phủ toàn bộ đường đi logic độc lập trong mã nguồn để giảm lỗi logic."},
	{ id:76, q:"Câu 76: Khi nào nên dùng kỹ thuật Bảng quyết định?", a:"Khi có nhiều điều kiện ảnh hưởng hành động. Gồm Conditions, Actions, và Rules."},
	{ id:77, q:"Câu 77: Rủi ro khi bỏ qua Unit Test và Integration Test.", a:"Dễ phát sinh lỗi ẩn, khó xác định nguyên nhân khi lỗi xảy ra trong kiểm thử hệ thống."},
	{ id:78, q:"Câu 78: Mục tiêu chính của kiểm thử phần mềm là gì?", a:"Phát hiện lỗi và đảm bảo sản phẩm đáp ứng yêu cầu người dùng."},
	{ id:79, q:"Câu 79: Ba kịch bản kiểm thử khả năng sử dụng cho website tin tức.", a:"1) Kiểm tra font và màu dễ đọc. 2) Kiểm tra điều hướng trên di động. 3) Kiểm tra tốc độ tải trang hợp lý."},
	{ id:80, q:"Câu 80: Phân biệt Walkthrough và Inspection.", a:"Walkthrough: không chính thức, thảo luận tự do. Inspection: chính thức, có biên bản và checklist rõ ràng."},
	{ id:81, q:"Câu 81: Kịch bản kiểm thử chức năng dẫn đường khi có gián đoạn.", a:"Kiểm tra khi đang chỉ đường thì bị ngắt cuộc gọi hoặc mất GPS. Đảm bảo ứng dụng tiếp tục chính xác sau khi kết nối lại."},
	{ id:82, q:"Câu 82: Kiểm thử khả năng sử dụng cho website là gì?", a:"Đánh giá mức độ dễ dùng, trực quan và hiệu quả của giao diện. Ví dụ: nút nhỏ khó bấm hoặc màu chữ khó đọc."},
	{ id:83, q:"Câu 83: Phân biệt Kiểm thử chịu đựng và Kiểm thử tải.", a:"Load test kiểm tra dưới tải bình thường, Stress test kiểm tra vượt quá tải để xem điểm giới hạn."},
	{ id:84, q:"Câu 84: Kiểm thử hộp trắng là gì và cần tài liệu gì?", a:"Là kiểm thử dựa vào mã nguồn, cần sơ đồ luồng điều khiển, điều kiện logic, và cấu trúc code."},
	{ id:85, q:"Câu 85: Lợi ích chính của tự động hóa kiểm thử trong quy trình phát triển.", a:"Giảm thời gian regression, tăng độ chính xác, và đảm bảo chất lượng ổn định giữa các bản phát hành."},
	{ id:86, q:"Câu 86: Sau khi sửa lỗi thanh toán, cần thực hiện loại kiểm thử nào?", a:"Kiểm thử hồi quy để đảm bảo lỗi đã được sửa và không ảnh hưởng phần khác của hệ thống."},
	{ id:87, q:"Câu 87: Phân biệt Statement Coverage và Branch Coverage.", a:"Statement: bao phủ từng dòng mã; Branch: bao phủ cả các nhánh điều kiện. Branch mạnh hơn vì kiểm tra nhiều trường hợp hơn."},
	{ id:88, q:"Câu 88: Quy trình kiểm thử trong mô hình Agile gồm những bước nào?", a:"Lập kế hoạch, viết test case, kiểm thử liên tục trong sprint, báo lỗi và phản hồi nhanh cho dev."},
	{ id:89, q:"Câu 89: Mô hình chữ V thể hiện mối quan hệ gì?", a:"Mỗi giai đoạn phát triển tương ứng một cấp độ kiểm thử. Ví dụ: thiết kế chi tiết ↔ unit test, yêu cầu ↔ acceptance test."},
	{ id:90, q:"Câu 90: Kịch bản kiểm thử bảo mật ưu tiên cho website ngân hàng.", a:"Kiểm tra SQL Injection, xác thực OTP, session timeout và mã hóa dữ liệu giao dịch."},
	{ id:91, q:"Câu 91: Chỉ ra mã chết trong đoạn code ví dụ.", a:"Dòng `print()` sau lệnh `return` là mã chết. Vì sau khi return, chương trình không bao giờ chạy tới dòng đó."},
	{ id:92, q:"Câu 92: Mục đích của buổi họp Kick-off trong đánh giá chính thức.", a:"Thống nhất mục tiêu, phạm vi và vai trò của các thành viên trước khi bắt đầu quá trình review."},
	{ id:93, q:"Câu 93: Mối quan hệ giữa Testing và Debugging là gì?", a:"Testing phát hiện lỗi, Debugging tìm và sửa lỗi. Hai quá trình này bổ trợ lẫn nhau."},
	{ id:94, q:"Câu 94: Phân tích độ phức tạp và thiết kế test cho hàm calculateBonus.", a:"Cyclomatic Complexity = 8 → cần ít nhất 8 test case để bao phủ nhánh. Chú ý lỗi thiếu return ở cuối hàm."},
	{ id:95, q:"Câu 95: Các giai đoạn của quy trình đánh giá chính thức (Formal Review).", a:"Planning → Kick-off → Preparation → Meeting → Rework → Follow-up."},
	{ id:96, q:"Câu 96: Giải thích lỗi phát sinh giữa Sprint 2 và 3 trong Agile.", a:"Đó là lỗi hồi quy do chức năng mới ảnh hưởng chức năng cũ. Cần kiểm thử hồi quy tự động mỗi sprint."},
	{ id:97, q:"Câu 97: Ở giai đoạn nào phát hiện lỗi mang lại hiệu quả chi phí cao nhất?", a:"Ở giai đoạn yêu cầu và thiết kế, vì sửa sớm ít tốn chi phí và thời gian hơn khi phần mềm đã phát hành."},
	{ id:98, q:"Câu 98: Phân biệt Error, Fault, và Failure.", a:"Error: sai sót con người; Fault: lỗi trong mã; Failure: chương trình hoạt động sai. Ví dụ: lập trình viên gõ sai điều kiện if."},
	{ id:99, q:"Câu 99: Hàm có Cyclomatic Complexity = 8 nói lên điều gì?", a:"Mã phức tạp, khó test và bảo trì. Nếu giảm xuống 4, code dễ hiểu và ít lỗi hơn."},
	{ id:100, q:"Câu 100: Ứng dụng chỉnh sửa ảnh bị treo khi áp dụng nhiều filter phức tạp. Đây là loại kiểm thử gì?", a:"Là kiểm thử hiệu năng (Performance/Stress). Cần theo dõi log, dùng profiler để xác định nguyên nhân tiêu tốn tài nguyên."}
];

let order = [];
let current = 0;
let userAnswers = [];

// helpers
function shuffleArray(arr){ for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]} }
function normalize(s){ return (s||"").toString().trim().toLowerCase(); }

function startQuiz(){
	order = questions.map((_,i)=>i);
	shuffleArray(order);
	current = 0;
	userAnswers = new Array(order.length).fill('');
	showQuestion();
	updateProgress();
	resultEl.classList.add('hidden');
	quizEl.classList.remove('hidden');
}

function showQuestion(){
	const idx = order[current];
	const item = questions[idx];
	questionEl.textContent = item.q;
	answerEl.value = userAnswers[current] || '';
	prevBtn.disabled = current===0;
	nextBtn.textContent = current===order.length-1 ? 'Hoàn tất' : 'Tiếp';
	updateProgress();
	answerEl.focus();
}

function updateProgress(){
	const pct = Math.round(((current)/order.length)*100);
	progressEl.innerHTML = `<div class="small">Câu ${current+1} / ${order.length}</div><div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>`;
}

nextBtn.addEventListener('click',()=>{
	const val = answerEl.value;
	userAnswers[current] = val;
	if(current < order.length-1){
		current++;
		showQuestion();
	} else {
		// finish
		showResults();
	}
});

prevBtn.addEventListener('click',()=>{
	userAnswers[current] = answerEl.value;
	if(current>0){ current--; showQuestion(); }
});

answerEl.addEventListener('keydown',(e)=>{
	if(e.key==='Enter'){ e.preventDefault(); nextBtn.click(); }
});

function showResults(){
	quizEl.classList.add('hidden');
	resultEl.classList.remove('hidden');

	let correctCount = 0;
	detailsEl.innerHTML = '';
	// iterate in presented order and show question, user answer, correct/incorrect
	order.forEach((qIdx, i)=>{
		const it = questions[qIdx];
		const user = (userAnswers[i]||'').trim();
		const right = it.a.trim();
		const ok = normalize(user) === normalize(right);
		if(ok) correctCount++;
		const div = document.createElement('div');
		div.className = 'result-item ' + (ok ? 'correct' : 'wrong');
		const qHtml = `<div><strong>${it.q}</strong></div>`;
		const uaHtml = `<div class="small">Bạn: <span class="user-answer">${user || '<empty>'}</span></div>`;
		const okHtml = ok ? `<div class="small" style="color:var(--ok)"><strong>Đúng</strong></div>` : `<div class="small" style="color:var(--bad)"><strong>Sai</strong></div>`;
		const ansHtml = ok ? '' : `<div class="correct-answer">Đáp án đúng: ${right}</div>`;
		div.innerHTML = qHtml + uaHtml + okHtml + ansHtml;
		detailsEl.appendChild(div);
	});
	summaryEl.innerHTML = `<p class="small">Đã trả lời: ${order.length}. Đúng: <strong>${correctCount}</strong>. Sai: <strong>${order.length-correctCount}</strong>.</p>`;
}

retryBtn.addEventListener('click',startQuiz);

// start on load
startQuiz();