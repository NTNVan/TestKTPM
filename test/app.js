// Quiz application - loads 100 Q&A and provides immediate feedback per question
document.addEventListener('DOMContentLoaded', () => {
	const qa = [
		{ q: 'Câu 25: So sánh bảng quyết định đầu vào giới hạn và mở rộng.', a: 'Limited entry kiểm tra ít điều kiện, còn extended entry bao phủ nhiều tổ hợp đầu vào hơn, phát hiện nhiều lỗi hơn.' },
		{ q: 'Câu 73: So sánh thách thức kiểm thử ứng dụng Native và Hybrid.', a: 'Native: tối ưu hiệu năng, cần nhiều thiết bị thật; Hybrid: tương thích đa nền tảng nhưng dễ lỗi giao diện.' },
		{ q: 'Câu 8: Phân biệt Website và Web Application.', a: 'Website chủ yếu hiển thị thông tin tĩnh; Web Application có chức năng tương tác, xử lý dữ liệu. Ví dụ: Báo điện tử vs. hệ thống đặt vé.' },
		{ q: 'Câu 28: Phân biệt Smoke Testing và Sanity Testing.', a: 'Smoke test: kiểm tra nhanh xem hệ thống có hoạt động không. Sanity test: kiểm tra sâu một phần nhỏ sau khi fix bug.' },
		{ q: 'Câu 63: Phân biệt Kiểm thử Alpha và Beta.', a: 'Alpha: thực hiện nội bộ; Beta: người dùng thật trải nghiệm trước khi phát hành.' },
		{ q: 'Câu 71: Phân biệt ứng dụng Native, Web, và Hybrid.', a: 'Native: viết riêng cho hệ điều hành; Web: chạy trên trình duyệt; Hybrid: kết hợp công nghệ web trong vỏ native.' },
		{ q: 'Câu 80: Phân biệt Walkthrough và Inspection.', a: 'Walkthrough: không chính thức, thảo luận tự do. Inspection: chính thức, có biên bản và checklist rõ ràng.' },
		{ q: 'Câu 83: Phân biệt Kiểm thử chịu đựng và Kiểm thử tải.', a: 'Load test kiểm tra dưới tải bình thường, Stress test kiểm tra vượt quá tải để xem điểm giới hạn.' },
		{ q: 'Câu 87: Phân biệt Statement Coverage và Branch Coverage.', a: 'Statement: bao phủ từng dòng mã; Branch: bao phủ cả các nhánh điều kiện. Branch mạnh hơn vì kiểm tra nhiều trường hợp hơn.' },
		{ q: 'Câu 98: Phân biệt Error, Fault, và Failure.', a: 'Error: sai sót con người; Fault: lỗi trong mã; Failure: chương trình hoạt động sai. Ví dụ: lập trình viên gõ sai điều kiện if.' },

		// TẠI SAO
		{ q: 'Câu 4: Tại sao 100% bao phủ câu lệnh chưa đủ phát hiện lỗi?', a: 'Vì chỉ đảm bảo chạy hết lệnh, chưa bao phủ tất cả nhánh và điều kiện logic. Lỗi có thể ẩn trong các điều kiện rẽ nhánh chưa được kiểm thử.' },
		{ q: 'Câu 9: Tại sao cần kiểm tra thông báo lỗi người dùng?', a: 'Giúp người dùng hiểu nguyên nhân lỗi và cách khắc phục. Tăng trải nghiệm và tính dễ sử dụng của phần mềm.' },
		{ q: 'Câu 19: Tại sao kiểm thử giá trị biên quan trọng?', a: 'Vì lỗi thường xảy ra tại ranh giới dữ liệu. Kiểm tra tại điểm min, max, min±1, max±1 giúp phát hiện lỗi dễ dàng.' },
		{ q: 'Câu 26: Tại sao kiểm thử an toàn và hiệu suất quan trọng với ứng dụng ngân hàng?', a: 'Vì liên quan đến tiền và dữ liệu cá nhân. Cần bảo mật, xử lý nhanh và ổn định.' },
		{ q: 'Câu 27: Tại sao kiểm thử bảo mật quan trọng với ứng dụng web?', a: 'Ứng dụng web dễ bị tấn công (SQLi, XSS). Phải kiểm tra lỗ hổng trước khi triển khai.' },
		{ q: 'Câu 30: Tại sao checklist quan trọng trong buổi đánh giá?', a: 'Giúp đảm bảo quy trình review nhất quán và không bỏ sót điểm cần kiểm tra.' },
		{ q: 'Câu 33: Kiểm thử hồi quy là gì và tại sao quan trọng?', a: 'Kiểm thử lại sau khi sửa lỗi hoặc thêm tính năng để đảm bảo không phát sinh lỗi mới.' },
		{ q: 'Câu 35: Tại sao review tập trung vào phát hiện khiếm khuyết thay vì chỉ trích tác giả?', a: 'Giúp tạo môi trường tích cực, tăng hiệu quả phát hiện lỗi và cải thiện tinh thần nhóm.' },
		{ q: 'Câu 45: Vai trò của Moderator trong Inspection và tại sao không nên là tác giả?', a: 'Moderator điều phối, giữ buổi review trung lập và hiệu quả. Nếu là tác giả sẽ mất tính khách quan.' },
		{ q: 'Câu 57: Tại sao phần mềm kém chất lượng là rào cản kinh tế?', a: 'Gây gián đoạn dịch vụ, mất uy tín và chi phí sửa lỗi lớn. Ví dụ: lỗi hệ thống thanh toán trực tuyến.' },
		{ q: 'Câu 67: Tại sao kiểm thử vòng lặp lồng nhau nên theo hướng từ trong ra ngoài?', a: 'Giúp cô lập lỗi và giảm số lượng test cần chạy, kiểm soát logic từng lớp lặp hiệu quả.' },
		{ q: 'Câu 68: Tại sao chi phí sửa lỗi sau khi phát hành cao hơn khi phát hiện sớm?', a: 'Vì khi lỗi lan sang nhiều module và người dùng đã sử dụng, việc khắc phục tốn thời gian và chi phí hỗ trợ.' },
		{ q: 'Câu 69: Tại sao cảnh báo \"Variable declared but never used\" là khiếm khuyết?', a: 'Vì gây lãng phí bộ nhớ, làm mã khó đọc và có thể ẩn lỗi logic.' },
		{ q: 'Câu 74: Tại sao nên kiểm thử trên thiết bị thật thay vì giả lập?', a: 'Vì thiết bị thật thể hiện chính xác về tốc độ, cảm ứng, camera và tiêu thụ năng lượng.' },

		// KTPM
		{ q: 'Câu 1: Kỹ năng quan trọng nhất trong môn Kiểm thử phần mềm là gì?', a: 'Kỹ năng phân tích yêu cầu và thiết kế test case logic. Giúp phát hiện lỗi sớm, đảm bảo phần mềm đáp ứng đúng yêu cầu.' },
		{ q: 'Câu 51: Tầm quan trọng của cập nhật kiến thức mới trong kiểm thử phần mềm.', a: 'Công nghệ và công cụ thay đổi nhanh, cần học liên tục qua blog, khóa học, cộng đồng QA.' },
		{ q: 'Câu 78: Mục tiêu chính của kiểm thử phần mềm là gì?', a: 'Phát hiện lỗi và đảm bảo sản phẩm đáp ứng yêu cầu người dùng.' },

		// KT
		{ q: 'Câu 2: Ứng dụng di động tốn pin thuộc loại kiểm thử nào?', a: 'Là kiểm thử hiệu năng (Performance/Power Testing). Ví dụ: dùng Android Profiler hoặc Battery Historian.' },
		{ q: 'Câu 5: Website hiển thị sai trên điện thoại thuộc loại kiểm thử nào?', a: 'Là kiểm thử giao diện và khả năng sử dụng (Usability/Responsive Testing).' },
		{ q: 'Câu 10: Thành phần nào cần kiểm thử khi kiểm thử chức năng website?', a: 'Kiểm tra form nhập liệu, nút bấm, liên kết, xử lý logic và lưu trữ dữ liệu.' },
		{ q: 'Câu 11: Mục đích của kiểm thử hiệu suất là gì?', a: 'Đánh giá tốc độ, độ ổn định và khả năng chịu tải của hệ thống.' },
		{ q: 'Câu 13: Kiểm thử vòng lặp hiệu quả nên chọn giá trị n nào?', a: 'n = 0, 1, 2, n–1, n. Bao phủ các trường hợp không lặp, một lần và nhiều lần.' },
		{ q: 'Câu 15: Mục đích của kiểm thử hồi phục (Recovery Testing).', a: 'Kiểm tra khả năng hệ thống khôi phục sau sự cố.' },
		{ q: 'Câu 17: Khi nào nên tự động hóa kiểm thử?', a: 'Khi kiểm thử lặp đi lặp lại hoặc cần độ chính xác cao. Ví dụ: Regression test.' },
		{ q: 'Câu 20: Ba thách thức khi kiểm thử trên thiết bị di động.', a: 'Đa dạng hệ điều hành, kích thước màn hình, và hiệu năng thiết bị thấp.' },
		{ q: 'Câu 32: Kiểm thử tĩnh là gì và lợi ích của nó?', a: 'Là kiểm thử không chạy chương trình, như review hoặc phân tích mã. Giúp phát hiện lỗi sớm.' },
		{ q: 'Câu 36: Kiểm thử chức năng \"Đăng nhập bằng Facebook\" cần lưu ý gì?', a: 'Kiểm tra kết nối API, quyền truy cập dữ liệu người dùng và xử lý lỗi khi từ chối quyền.' },
		{ q: 'Câu 37: Kiểm thử khả năng tương thích cho ứng dụng web là gì?', a: 'Kiểm tra hoạt động trên các trình duyệt, hệ điều hành và độ phân giải khác nhau.' },
		{ q: 'Câu 41: Kịch bản kiểm thử bảo mật cho đăng nhập web.', a: 'Kiểm tra SQL Injection, brute-force, XSS và session timeout.' },
		{ q: 'Câu 42: Trình bày 4 cấp độ kiểm thử chính theo mô hình chữ V.', a: 'Unit Test, Integration Test, System Test, Acceptance Test.' },
		{ q: 'Câu 43: Kịch bản kiểm thử giỏ hàng của trang thương mại điện tử.', a: 'Thêm, cập nhật, xóa sản phẩm, và thanh toán; kiểm tra tổng tiền cập nhật đúng.' },
		{ q: 'Câu 38: Nếu tự động hóa kiểm thử web, chọn công cụ nào và vì sao?', a: 'Selenium vì hỗ trợ nhiều ngôn ngữ, trình duyệt và tích hợp CI/CD dễ dàng.' },
		{ q: 'Câu 47: Kịch bản kiểm thử cho thông báo đẩy trong ứng dụng mạng xã hội.', a: 'Kiểm tra gửi đúng người, hiển thị đúng nội dung và hoạt động cả khi ứng dụng nền.' },
		{ q: 'Câu 48: Loại hình kiểm thử đặc thù cần chú trọng cho ứng dụng bản đồ di động.', a: 'Kiểm thử GPS, mạng yếu, hiệu năng và gián đoạn.' },
		{ q: 'Câu 52: Chiến lược kiểm thử kết hợp kỹ thuật hộp đen cho tìm kiếm nâng cao.', a: 'Kết hợp Phân vùng tương đương và Bảng quyết định để bao phủ tổ hợp đầu vào.' },
		{ q: 'Câu 53: Trường hợp ưu tiên khi kiểm thử vòng lặp đơn giản.', a: 'Test 0, 1, nhiều lần và giới hạn tối đa.' },
		{ q: 'Câu 59: Vai trò của Stub và Driver trong kiểm thử tích hợp.', a: 'Stub mô phỏng module con, Driver mô phỏng module cha.' },
		{ q: 'Câu 61: Phát triển hướng kiểm thử (TDD) là gì?', a: 'Viết test trước khi viết mã; giúp đảm bảo code đáp ứng yêu cầu.' },
		{ q: 'Câu 64: Lợi ích của tự động hóa kiểm thử trong dự án phần mềm.', a: 'Tiết kiệm thời gian, tăng độ chính xác và tái sử dụng test case.' },
		{ q: 'Câu 65: Kiểm thử đơn vị là gì và ai thực hiện?', a: 'Kiểm thử từng hàm nhỏ, thường do lập trình viên thực hiện.' },
		{ q: 'Câu 66: Kiểm thử hộp đen dựa vào tài liệu nào?', a: 'Dựa vào yêu cầu hoặc đặc tả chức năng, không cần xem mã nguồn.' },
		{ q: 'Câu 72: Sử dụng bảng quyết định để kiểm thử chức năng xuất báo cáo.', a: '3 biến: định dạng(PDF/Excel), thời gian(ngày/tuần/tháng), biểu đồ(có/không) → 12 tổ hợp.' },
		{ q: 'Câu 75: Mục tiêu của Kiểm thử đường dẫn cơ sở (Basis Path Testing).', a: 'Đảm bảo bao phủ toàn bộ đường đi logic độc lập trong mã nguồn.' },
		{ q: 'Câu 79: Ba kịch bản kiểm thử khả năng sử dụng cho website tin tức.', a: '1) Kiểm tra font và màu dễ đọc. 2) Kiểm tra điều hướng trên di động. 3) Kiểm tra tốc độ tải trang.' },
		{ q: 'Câu 81: Kịch bản kiểm thử chức năng dẫn đường khi có gián đoạn.', a: 'Kiểm tra khi đang chỉ đường thì bị ngắt cuộc gọi hoặc mất GPS; ứng dụng cần tiếp tục chính xác.' },
		{ q: 'Câu 82: Kiểm thử khả năng sử dụng cho website là gì?', a: 'Đánh giá mức độ dễ dùng, trực quan và hiệu quả của giao diện.' },
		{ q: 'Câu 84: Kiểm thử hộp trắng là gì và cần tài liệu gì?', a: 'Là kiểm thử dựa vào mã nguồn, cần sơ đồ luồng điều khiển và điều kiện logic.' },
		{ q: 'Câu 85: Lợi ích chính của tự động hóa kiểm thử trong quy trình phát triển.', a: 'Giảm thời gian regression, tăng độ chính xác, đảm bảo chất lượng ổn định.' },
		{ q: 'Câu 86: Sau khi sửa lỗi thanh toán, cần thực hiện loại kiểm thử nào?', a: 'Kiểm thử hồi quy để đảm bảo sửa lỗi không ảnh hưởng phần khác.' },
		{ q: 'Câu 88: Quy trình kiểm thử trong mô hình Agile gồm những bước nào?', a: 'Lập kế hoạch, viết test case, kiểm thử liên tục trong sprint, báo lỗi và phản hồi nhanh.' },
		{ q: 'Câu 90: Kịch bản kiểm thử bảo mật ưu tiên cho website ngân hàng.', a: 'Kiểm tra SQL Injection, xác thực OTP, session timeout và mã hóa dữ liệu giao dịch.' },
		{ q: 'Câu 100: Ứng dụng chỉnh sửa ảnh bị treo khi áp dụng nhiều filter phức tạp. Đây là loại kiểm thử gì?', a: 'Là kiểm thử hiệu năng (Performance/Stress). Dùng profiler để xác định nguyên nhân.' },

		// PHÂN TÍCH
		{ q: 'Câu 3: Áp dụng phân tích giá trị biên cho tính cước taxi.', a: 'Kiểm tra tại các điểm biên: 1 km, 2 km, 10 km, 11 km.' },
		{ q: 'Câu 21: Vai trò của công cụ phân tích tĩnh trong việc cải thiện chất lượng phần mềm?', a: 'Phát hiện lỗi sớm trong mã nguồn trước khi chạy chương trình.' },
		{ q: 'Câu 39: Người dùng nhập 30/02/2023 khiến hệ thống treo. Phân tích lỗi?', a: 'Error: dev quên xử lý ngày không hợp lệ. Fault: logic sai. Failure: app treo.' },
		{ q: 'Câu 44: Ba loại khiếm khuyết công cụ phân tích tĩnh có thể phát hiện.', a: 'Biến chưa sử dụng, mã unreachable, và lỗi cú pháp.' },
		{ q: 'Câu 94: Phân tích độ phức tạp và thiết kế test cho hàm calculateBonus.', a: 'Cyclomatic Complexity = 8 → cần ít nhất 8 test case; chú ý thiếu return.' },

		// LOẠI CÒN LẠI
		{ q: 'Câu 6: Phân vùng tương đương cho từ khóa (3–50 ký tự) và khoảng giá.', a: 'Từ khóa: <3 (không hợp lệ), 3–50 (hợp lệ), >50 (không hợp lệ). Giá: <100k, 100–500k, >500k.' },
		{ q: 'Câu 7: Dev nói \"đó là tính năng, không phải lỗi\", bạn xử lý thế nào?', a: 'Dựa vào tài liệu yêu cầu/đặc tả để chứng minh; trao đổi với dev và BA.' },
		{ q: 'Câu 12: Ba đặc điểm của một tester giỏi là gì?', a: 'Tỉ mỉ, tư duy phản biện và giao tiếp tốt.' },
		{ q: 'Câu 14: Khi review Test Plan, cần kiểm tra những gì?', a: 'Kiểm tra mục tiêu, phạm vi, tài nguyên, rủi ro, tiêu chí bắt đầu/kết thúc.' },
		{ q: 'Câu 16: Kỹ thuật đoán lỗi (Error Guessing) là gì?', a: 'Dựa vào kinh nghiệm tester để đoán nơi có lỗi tiềm ẩn.' },
		{ q: 'Câu 18: Ba vai trò chính trong buổi Inspection.', a: 'Moderator, Author, Recorder.' },
		{ q: 'Câu 22: Nếu test case đạt 100% bao phủ nhánh, có chắc tìm ra hết lỗi không?', a: 'Không, vì có thể còn lỗi logic hoặc điều kiện phức tạp chưa phát hiện.' },
		{ q: 'Câu 23: Khi review code dài 100 dòng, nên nhận xét gì?', a: 'Chia nhỏ hàm để dễ bảo trì, tuân thủ SRP.' },
		{ q: 'Câu 24: Chiến lược tích hợp Big Bang là gì và rủi ro lớn nhất?', a: 'Tích hợp tất cả module cùng lúc; rủi ro là khó xác định nguồn gốc lỗi.' },
		{ q: 'Câu 29: Giải thích nguyên tắc \"Testing shows presence of bugs, not their absence\".', a: 'Kiểm thử chỉ chứng minh có lỗi, không thể chứng minh phần mềm hoàn toàn không lỗi.' },
		{ q: 'Câu 31: Bao phủ điều kiện cho if(x>10 and y<100)?', a: 'Cần test 4 trường hợp: (11,99),(9,99),(11,101),(9,101).' },
		{ q: 'Câu 34: Làm sao trưởng nhóm đảm bảo chất lượng test case?', a: 'Review định kỳ, tiêu chí viết rõ ràng, và peer review.' },
		{ q: 'Câu 40: Các trường hợp cần kiểm tra khi test form đăng ký web?', a: 'Dữ liệu hợp lệ/không hợp lệ, bỏ trống, ký tự đặc biệt, độ dài, trùng lặp.' },
		{ q: 'Câu 46: Khác biệt vai trò tester trong Waterfall và Agile.', a: 'Waterfall: tester làm sau dev; Agile: tester tham gia sớm, kiểm thử liên tục.' },
		{ q: 'Câu 49: Giá trị cần kiểm tra bằng BVA cho tuổi 18–60.', a: '17,18,19,59,60,61.' },
		{ q: 'Câu 50: Chỉ số mã (Code Metrics) là gì?', a: 'Thông số đo độ phức tạp, chất lượng mã; ví dụ Cyclomatic Complexity.' },
		{ q: 'Câu 54: Cyclomatic Complexity là gì và ý nghĩa.', a: 'Số đường đi độc lập trong mã; giá trị cao → cần nhiều test.' },
		{ q: 'Câu 55: Tổ chức và quản lý test case trong dự án lớn thế nào?', a: 'Phân nhóm theo module, dùng ID, ma trận truy vết, công cụ như Jira/TestLink.' },
		{ q: 'Câu 56: Chiến lược tích hợp Sandwich là gì?', a: 'Kết hợp ưu điểm Top-Down và Bottom-Up.' },
		{ q: 'Câu 58: Ba loại khiếm khuyết trong tài liệu yêu cầu.', a: 'Yêu cầu mơ hồ, thiếu thông tin, hoặc mâu thuẫn.' },
		{ q: 'Câu 60: Sau khi dev báo fix lỗi giỏ hàng, test cần làm gì?', a: 'Thực hiện kiểm thử hồi quy.' },
		{ q: 'Câu 62: Kỹ thuật Phân vùng tương đương là gì?', a: 'Chia dữ liệu thành nhóm hợp lệ/không hợp lệ để giảm test case.' },
		{ q: 'Câu 70: Thiết kế 4 test case cho username (6–20 ký tự, không ký tự đặc biệt, duy nhất).', a: '1) <6 ký tự, 2) chứa ký tự đặc biệt, 3) trùng username, 4) hợp lệ 8 ký tự.' },
		{ q: 'Câu 76: Khi nào nên dùng kỹ thuật Bảng quyết định?', a: 'Khi có nhiều điều kiện ảnh hưởng hành động.' },
		{ q: 'Câu 77: Rủi ro khi bỏ qua Unit Test và Integration Test.', a: 'Dễ phát sinh lỗi ẩn, khó xác định nguyên nhân khi lỗi hệ thống.' },
		{ q: 'Câu 89: Mô hình chữ V thể hiện mối quan hệ gì?', a: 'Mỗi giai đoạn phát triển tương ứng một cấp độ kiểm thử.' },
		{ q: 'Câu 91: Chỉ ra mã chết trong đoạn code ví dụ.', a: 'Dòng print() sau return là mã chết.' },
		{ q: 'Câu 92: Mục đích của buổi Kick-off trong đánh giá chính thức.', a: 'Thống nhất mục tiêu, phạm vi và vai trò trước khi bắt đầu review.' },
		{ q: 'Câu 93: Mối quan hệ giữa Testing và Debugging là gì?', a: 'Testing phát hiện lỗi, Debugging tìm và sửa lỗi.' },
		{ q: 'Câu 95: Các giai đoạn của quy trình đánh giá chính thức (Formal Review).', a: 'Planning → Kick-off → Preparation → Meeting → Rework → Follow-up.' },
		{ q: 'Câu 96: Giải thích lỗi phát sinh giữa Sprint 2 và 3 trong Agile.', a: 'Lỗi hồi quy do chức năng mới ảnh hưởng chức năng cũ; cần regression test mỗi sprint.' },
		{ q: 'Câu 97: Ở giai đoạn nào phát hiện lỗi mang lại hiệu quả chi phí cao nhất?', a: 'Ở giai đoạn yêu cầu và thiết kế.' },
		{ q: 'Câu 99: Hàm có Cyclomatic Complexity = 8 nói lên điều gì?', a: 'Mã phức tạp, khó test và bảo trì.' }
	];

	// Ensure we have 100 items: if fewer, append placeholders to reach 100
	const TOTAL = 100;
	if (qa.length < TOTAL) {
		for (let i = qa.length + 1; i <= TOTAL; i++) {
			qa.push({ q: `Câu ${i}: (Bổ sung) Hỏi ví dụ ${i}`, a: `(Đáp án mẫu cho câu ${i})` });
		}
	}

		// UI elements
	const questionEl = document.getElementById('question');
		const answerInput = document.getElementById('answer');
		const checkBtn = document.getElementById('checkBtn');
		const nextBtn = document.getElementById('nextBtn');
		const backBtn = document.getElementById('backBtn');
			const clearBtn = document.getElementById('clearBtn');
	const feedbackEl = document.getElementById('feedback');
	const progressCurrent = document.getElementById('current');
	const progressTotal = document.getElementById('total');
	const summaryEl = document.getElementById('summary');
	const quizEl = document.getElementById('quiz');
	const scoreEl = document.getElementById('score');
	const wrongListEl = document.getElementById('wrongList');
	const restartBtn = document.getElementById('restartBtn');

		const STORAGE_KEY = 'quizState_v1';

		let index = 0;
		const userAnswers = new Array(qa.length).fill(null);
		const answered = new Array(qa.length).fill(false);

	progressTotal.textContent = qa.length;

		function render() {
			const item = qa[index];
			progressCurrent.textContent = index + 1;
			questionEl.textContent = item.q;
			answerInput.value = userAnswers[index] || '';
			feedbackEl.className = 'feedback';

				// If this question was already answered, show the correct answer below
				if (answered[index]) {
					feedbackEl.innerHTML = `Đáp án đúng: <strong>${qa[index].a}</strong>`;
					feedbackEl.classList.remove('ok');
					feedbackEl.classList.add('bad');
				} else {
					feedbackEl.textContent = '';
				}

			// navigation buttons state
			backBtn.disabled = index === 0;
			// next enabled only if answered; otherwise disable
			nextBtn.disabled = !answered[index];

			updateScoreDisplay();
			answerInput.focus();
		}

			// persistence
			function saveState(){
				try{
							const state = {
								index,
								userAnswers,
								answered,
								qaLen: qa.length,
								timestamp: Date.now()
							};
					localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
				}catch(e){
					console.warn('Unable to save state', e);
				}
			}

			function clearState(){
				localStorage.removeItem(STORAGE_KEY);
			}

			function loadState(){
				try{
					const raw = localStorage.getItem(STORAGE_KEY);
					if(!raw) return false;
					const state = JSON.parse(raw);
					// basic validation
					if(!state || state.qaLen !== qa.length) return false;
					// restore arrays carefully
							index = typeof state.index === 'number' ? state.index : 0;
							for(let i=0;i<qa.length;i++){
								userAnswers[i] = state.userAnswers && state.userAnswers[i] != null ? state.userAnswers[i] : null;
								answered[i] = state.answered && !!state.answered[i];
							}
					return true;
				}catch(e){
					console.warn('Unable to load state', e);
					return false;
				}
			}

		function normalize(s) {
			// Normalize: remove diacritics, strip punctuation, collapse whitespace, lower-case
			if (!s) return '';
			try {
				// remove Vietnamese and other accents
				let t = s.normalize && s.normalize('NFD') ? s.normalize('NFD') : s;
				t = t.replace(/[\u0300-\u036f]/g, ''); // remove combining marks
				// remove punctuation/symbols but keep letters/numbers and spaces
				t = t.replace(/[^0-9\p{L}\s]/gu, '');
				// collapse whitespace and lowercase
				t = t.replace(/\s+/g, ' ').trim().toLowerCase();
				return t;
			} catch (e) {
				// Fallback for environments without unicode property escapes
				let t = s.normalize && s.normalize('NFD') ? s.normalize('NFD') : s;
				t = t.replace(/[\u0300-\u036f]/g, '');
				t = t.replace(/[^0-9a-zA-Z\s]/g, '');
				t = t.replace(/\s+/g, ' ').trim().toLowerCase();
				return t;
			}

				// Extract keyword tokens from a normalized string
				function extractKeywords(s) {
					const text = normalize(s);
					if (!text) return [];
					// split into words
					const parts = text.split(' ');
					// simple stopwords in Vietnamese and English
					const stop = new Set([
						'la','là','va','và','cua','của','co','có','cho','khi','thi','thì','nhung','những','nhieu','nhiều','de','để','trong','voi','với','do','doi','mot','một','can','cần','vi','vì','tai','tại','hoac','hoặc','nhu','như','o','ở','da','đã','se','sẽ','ra','den','đến','giup','giúp','vi','ví','du','ví dụ','vd',
						'the','and','is','in','of','to','for','a','an','as','on','by','with','that','this','be','are','it'
					]);

					const kws = [];
					for (let p of parts) {
						p = p.trim();
						if (p.length < 3) continue; // ignore very short words
						if (stop.has(p)) continue;
						// remove numeric-only tokens
						if (/^[0-9]+$/.test(p)) continue;
						if (!kws.includes(p)) kws.push(p);
					}
					return kws;
				}

				// Check semantic similarity by keyword overlap.
				// Returns { ok: boolean, matched: number, total: number }
				function keywordMatch(expected, actual) {
					const ek = extractKeywords(expected);
					const ak = extractKeywords(actual);
					if (ek.length === 0) {
						// fall back to exact normalized compare
						return { ok: normalize(expected) === normalize(actual), matched: 0, total: 0 };
					}
					let matched = 0;
					for (const word of ek) {
						if (ak.includes(word)) matched++;
					}
					const ratio = matched / ek.length;
					// Accept if at least 60% keywords matched OR at least 2 keywords matched
					const ok = ratio >= 0.6 || matched >= Math.min(2, ek.length);
					return { ok, matched, total: ek.length };
				}
		}

		checkBtn.addEventListener('click', () => {
			const ua = answerInput.value || '';
			userAnswers[index] = ua;
			const expected = qa[index].a;
			answered[index] = true;

			// Show correct answer below; do not mark right/wrong
			feedbackEl.innerHTML = `Đáp án đúng: <strong>${expected}</strong>`;
			feedbackEl.classList.remove('ok');
			feedbackEl.classList.add('bad');

			saveState();
			// enable next
			nextBtn.disabled = false;
		});

	nextBtn.addEventListener('click', () => {
		// move to next question or finish
				if (index < qa.length - 1) {
					index++;
					render();
					saveState();
				} else {
					showSummary();
				}
	});

		backBtn.addEventListener('click', () => {
			if (index > 0) {
				index--;
					render();
					saveState();
			}
		});

	answerInput.addEventListener('keydown', (e) => {
		if (e.key === 'Enter') {
			e.preventDefault();
			checkBtn.click();
		}
	});

	function showSummary() {
			// compute score from saved answers using semantic match
			const wrong = [];
			let correctCount = 0;
			for (let i = 0; i < qa.length; i++) {
				const ua = userAnswers[i] || '';
				const km = keywordMatch(qa[i].a, ua);
				if (normalize(ua) === normalize(qa[i].a) || km.ok) {
					correctCount++;
				} else {
					wrong.push({ i: i + 1, q: qa[i].q, you: ua, a: qa[i].a });
				}
			}

		quizEl.classList.add('hidden');
		summaryEl.classList.remove('hidden');
		scoreEl.textContent = `Bạn được ${correctCount} / ${qa.length} câu đúng.`;

		wrongListEl.innerHTML = '';
		if (wrong.length === 0) {
			wrongListEl.innerHTML = '<p>Tuyệt vời — tất cả đều đúng.</p>';
		} else {
			wrong.forEach(w => {
				const div = document.createElement('div');
				div.className = 'wrong-item';
				div.innerHTML = `<strong>${w.i}) ${w.q}</strong>
												 <div>Bạn trả lời: ${w.you ? escapeHtml(w.you) : '<em>(trống)</em>'}</div>
												 <div>Đáp án đúng: <em>${escapeHtml(w.a)}</em></div>`;
				wrongListEl.appendChild(div);
			});
		}
	}

	restartBtn.addEventListener('click', () => {
		// reset
		index = 0; userAnswers.fill(null); answered.fill(false);
		quizEl.classList.remove('hidden');
		summaryEl.classList.add('hidden');
		clearState();
		render();
	});

	clearBtn.addEventListener('click', () => {
		if(confirm('Xác nhận xóa tiến trình đã lưu?')){
			clearState();
			// also reset current session
			index = 0; userAnswers.fill(null); answered.fill(false);
			quizEl.classList.remove('hidden');
			summaryEl.classList.add('hidden');
			render();
		}
	});

	function escapeHtml(str){
		return (str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
	}

		// try to load saved progress
		const hasSaved = loadState();
		if(hasSaved){
			if(confirm('Tìm thấy tiến trình làm bài trước đó. Bạn muốn tiếp tục từ chỗ dừng không?')){
				// restore view
				updateScoreDisplay();
				render();
			} else {
				clearState();
				updateScoreDisplay();
				render();
			}
		} else {
			updateScoreDisplay();
			render();
		}

			function updateScoreDisplay(){
				// no-op: live scoring disabled per user request
			}
});

