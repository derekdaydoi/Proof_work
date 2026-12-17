// DEMONSTRATION CONTENT. Every person and project in this file is fictional.
// It exists to show how Proofwork works across disciplines. All numbers are invented
// for illustration and are marked as such in the UI.
import { H, P, L, M, T, PR, TREE, TL, Q } from './blocks.js';

const u = (id, displayName, headline, role, discipline, industry, level, location, skills, bio) => ({
  id, username: id.replace('u_', ''), displayName, headline, role, discipline, industry, level, location, skills, bio,
  links: [], approach: [], demo: true, createdAt: '2025-06-01T00:00:00Z', updatedAt: '2026-10-01T00:00:00Z',
});

export const demoUsers = [
  u('u_minh-an', 'Lê Minh An', 'Product Manager · Lending products', 'Senior Product Manager', 'product', 'lending', 'senior', 'TP. Hồ Chí Minh',
    ['Product discovery', 'Thiết kế sản phẩm', 'Thử nghiệm A/B', 'Product analytics'], 'Hồ sơ minh họa. Quản lý sản phẩm vay tiêu dùng, thích bắt đầu từ hành vi thật của khách hàng.'),
  u('u_thu-ha', 'Phạm Thu Hà', 'Credit Risk Analyst · Chính sách và mô hình', 'Credit Risk Lead', 'risk', 'lending', 'lead', 'Hà Nội',
    ['Phân tích rủi ro tín dụng', 'Mô phỏng chính sách', 'Scorecard', 'SQL'], 'Hồ sơ minh họa. Làm chính sách duyệt vay và hệ thống cảnh báo sớm.'),
  u('u_quoc-bao', 'Trần Quốc Bảo', 'Data Analyst · Phân khúc và gian lận', 'Data Analyst', 'data', 'fintech', 'mid', 'Đà Nẵng',
    ['Python', 'SQL', 'Phân khúc khách hàng', 'Phát hiện gian lận'], 'Hồ sơ minh họa. Thích biến dữ liệu giao dịch thành quy tắc mà đội vận hành dùng được.'),
  u('u_ngoc-mai', 'Đỗ Ngọc Mai', 'Operations Manager · Quy trình và chuỗi cung ứng', 'Operations Manager', 'operations', 'logistics', 'senior', 'Bình Dương',
    ['Lean', 'Cải tiến quy trình', 'Dự báo nhu cầu', 'Quản lý tồn kho'], 'Hồ sơ minh họa. Đo trước, sửa sau.'),
  u('u_hai-dang', 'Vũ Hải Đăng', 'Financial Analyst · Unit economics', 'FP&A Analyst', 'finance', 'banking', 'mid', 'TP. Hồ Chí Minh',
    ['Mô hình tài chính', 'Unit economics', 'Excel', 'Customer lifetime value'], 'Hồ sơ minh họa. Làm việc ở chỗ giao nhau giữa tài chính và sản phẩm.'),
  u('u_khanh-linh', 'Ngô Khánh Linh', 'Strategy Consultant · Financial services', 'Strategy Consultant', 'strategy', 'insurance', 'mid', 'Singapore',
    ['Chiến lược thâm nhập thị trường', 'Phân tích đối thủ', 'Nghiên cứu thị trường', 'Phỏng vấn khách hàng'], 'Hồ sơ minh họa. Tư vấn chiến lược cho các công ty dịch vụ tài chính.'),
  u('u_gia-huy', 'Bùi Gia Huy', 'Growth Marketing Analyst', 'Marketing Analyst', 'marketing', 'software', 'junior', 'Hà Nội',
    ['Phân tích phễu', 'Thử nghiệm A/B', 'SQL', 'Marketing analytics'], 'Hồ sơ minh họa. Theo dõi người dùng từ lần chạm đầu tiên đến lần trả tiền thứ hai.'),
];

const d = (o) => ({ evidenceClassification: 'hypothetical', projectStatus: 'completed', ...o, demo: true });

export const demoProjects = [
  d({ id: 'd_revolving', authorId: 'u_minh-an', slug: 'thiet-ke-han-muc-quay-vong-cho-khach-vay-hien-huu',
    title: 'Thiết kế hạn mức tín dụng quay vòng cho khách vay hiện hữu',
    summary: 'Biến khoản vay một lần thành hạn mức dùng nhiều lần cho khách trả tốt, với luật cấp hạn mức dựa trên lịch sử trả nợ thay vì hồ sơ mới.',
    cover: { type: 'generated', kind: 'flow', accent: 'c1', label: 'Hạn mức quay vòng' },
    category: 'product', industry: 'lending', projectType: 'product', authorRole: 'Product Manager', skills: ['Product discovery', 'Thiết kế sản phẩm', 'Phân tích rủi ro tín dụng'],
    publishedAt: '2026-10-12T00:00:00Z', demoStats: { appreciations: 214, views: 3120 },
    blocks: [
      H('Vấn đề', 'problem'), P('Khách đã trả hết khoản vay phải làm lại hồ sơ từ đầu khi cần vay tiếp. Phần lớn bỏ đi ở bước nộp giấy tờ.'),
      H('Ra quyết định', 'decision'), T('', `Phương án | Ưu | Nhược
Khoản vay mới duyệt nhanh | Dễ triển khai | Vẫn phải nộp hồ sơ
Hạn mức quay vòng | Rút tiền khi cần, không làm lại hồ sơ | Cần luật quản lý hạn mức và giám sát hành vi`),
      H('Giải pháp', 'solution'), PR(`Đủ điều kiện | Trả đúng hạn 6 kỳ liên tiếp
Cấp hạn mức | Theo thu nhập đã xác minh và lịch sử trả
Rút tiền | Tối thiểu 1 triệu, nhận trong ngày
Giám sát | Giảm hạn mức khi quá hạn lần đầu`),
      H('Kết quả & tác động', 'results'), M(['+18%', 'Tỷ lệ vay lại sau 6 tháng', 'estimated'], ['−40%', 'Thời gian từ yêu cầu đến giải ngân', 'proposed']),
      H('Bài học', 'learnings'), P('Rủi ro lớn nhất không nằm ở người được cấp hạn mức mà ở luật giảm hạn mức: giảm quá chậm thì lỗ, quá nhanh thì khách tốt bỏ đi.'),
    ] }),
  d({ id: 'd_policy-sim', authorId: 'u_thu-ha', slug: 'toi-uu-ty-le-duyet-bang-mo-phong-chinh-sach',
    title: 'Tối ưu tỷ lệ duyệt vay bằng mô phỏng chính sách',
    summary: 'Chạy lại 12 tháng hồ sơ cũ qua 4 phương án ngưỡng điểm để thấy đánh đổi giữa tỷ lệ duyệt và tỷ lệ nợ xấu trước khi đổi chính sách thật.',
    cover: { type: 'generated', kind: 'scatter', accent: 'c6', label: 'Duyệt × Nợ xấu' },
    category: 'risk', industry: 'lending', projectType: 'policy', authorRole: 'Credit Risk Lead', skills: ['Mô phỏng chính sách', 'Phân tích rủi ro tín dụng', 'SQL'],
    publishedAt: '2026-09-20T00:00:00Z', demoStats: { appreciations: 187, views: 2410 },
    blocks: [
      H('Bối cảnh', 'context'), P('Kinh doanh muốn tăng tỷ lệ duyệt; rủi ro lo nợ xấu tăng theo. Hai bên tranh luận bằng cảm giác.'),
      H('Nghiên cứu & phân tích', 'analysis'), T('Bốn phương án ngưỡng', `Phương án | Tỷ lệ duyệt | Nợ xấu dự kiến
Hiện tại | 61% | 4,2%
A | 66% | 4,6%
B | 70% | 5,4%
C | 74% | 6,9%`),
      H('Ra quyết định', 'decision'), P('Chọn phương án A: tăng 5 điểm duyệt, nợ xấu tăng 0,4 điểm, nằm trong khẩu vị rủi ro đã thống nhất.'),
      H('Giới hạn & đánh đổi', 'tradeoffs'), P('Mô phỏng chỉ biết kết quả của hồ sơ đã được duyệt. Hồ sơ bị từ chối được suy luận (reject inference), nên con số là ước tính.'),
    ] }),
  d({ id: 'd_segmentation', authorId: 'u_quoc-bao', slug: 'phan-khuc-khach-hang-theo-hanh-vi-giao-dich',
    title: 'Phân khúc khách hàng theo hành vi giao dịch',
    summary: 'Từ 14 đặc trưng giao dịch, chia ví điện tử thành 5 nhóm có hành động riêng cho từng nhóm, thay cho phân khúc theo độ tuổi và thu nhập.',
    cover: { type: 'generated', kind: 'segments', accent: 'c4', label: '5 phân khúc' },
    category: 'data', industry: 'fintech', projectType: 'analysis', authorRole: 'Data Analyst', skills: ['Python', 'Phân khúc khách hàng', 'SQL'],
    publishedAt: '2026-08-30T00:00:00Z', demoStats: { appreciations: 156, views: 2890 },
    blocks: [
      H('Vấn đề', 'problem'), P('Marketing gửi cùng một ưu đãi cho mọi người. Phân khúc theo nhân khẩu học không dự đoán được ai sẽ phản hồi.'),
      H('Nghiên cứu & phân tích', 'analysis'), L(['Tần suất, giá trị, độ đa dạng loại giao dịch, giờ giao dịch.', 'Chuẩn hóa, giảm chiều, rồi phân cụm k-means; chọn k = 5 theo độ ổn định giữa các tháng.']),
      H('Giải pháp', 'solution'), T('', `Nhóm | Mô tả | Hành động
Thanh toán hóa đơn | Đều đặn, giá trị thấp | Nhắc lịch, hoàn tiền nhỏ
Chuyển tiền | Giá trị cao, ít loại | Miễn phí chuyển
Mua sắm | Nhiều loại, cuối tuần | Ưu đãi đối tác
Mới, ít dùng | Dưới 3 giao dịch | Hướng dẫn dùng
Rời bỏ | Không giao dịch 60 ngày | Kéo lại có điều kiện`),
      H('Bài học', 'learnings'), P('Một phân khúc chỉ có giá trị khi đội vận hành gọi tên được nó và biết làm gì với nó.'),
    ] }),
  d({ id: 'd_turnaround', authorId: 'u_ngoc-mai', slug: 'giam-thoi-gian-xu-ly-bang-tai-thiet-ke-quy-trinh',
    title: 'Giảm thời gian xử lý hồ sơ bằng tái thiết kế quy trình',
    summary: 'Đo thời gian chờ ở từng bước, phát hiện 70% thời gian là chờ chuyển tay, và gộp ba bước kiểm tra thành một.',
    cover: { type: 'generated', kind: 'process', accent: 'c3', label: 'Thời gian chờ' },
    category: 'operations', industry: 'banking', projectType: 'process', authorRole: 'Operations Manager', skills: ['Lean', 'Cải tiến quy trình'],
    publishedAt: '2026-07-18T00:00:00Z', demoStats: { appreciations: 98, views: 1530 },
    blocks: [
      H('Vấn đề', 'problem'), P('Một hồ sơ mất trung bình 4,5 ngày, trong khi thời gian thao tác thực tế chưa tới 3 giờ.'),
      H('Nghiên cứu & phân tích', 'analysis'), PR(`Tiếp nhận | 0,5 ngày chờ
Kiểm tra giấy tờ | 1,5 ngày chờ
Thẩm định | 1 ngày chờ
Phê duyệt | 1 ngày chờ
Giải ngân | 0,5 ngày chờ`),
      H('Giải pháp', 'solution'), L(['Gộp kiểm tra giấy tờ vào bước tiếp nhận.', 'Hồ sơ dưới ngưỡng được phê duyệt ngay ở bước thẩm định.', 'Bảng theo dõi hàng chờ theo giờ thay vì theo ngày.']),
      H('Kết quả & tác động', 'results'), M(['4,5 → 2 ngày', 'Thời gian xử lý trung bình', 'estimated']),
    ] }),
  d({ id: 'd_ews', authorId: 'u_thu-ha', slug: 'khung-canh-bao-som-rui-ro-tin-dung',
    title: 'Xây khung cảnh báo sớm rủi ro tín dụng',
    summary: 'Ba lớp tín hiệu (hành vi trả nợ, giao dịch, thông tin bên ngoài) gom thành một danh sách theo dõi hằng tuần, mỗi tín hiệu có người xử lý.',
    cover: { type: 'generated', kind: 'line', accent: 'c2', label: 'Tín hiệu sớm' },
    category: 'risk', industry: 'lending', projectType: 'policy', authorRole: 'Credit Risk Lead', skills: ['Phân tích rủi ro tín dụng', 'SQL'],
    publishedAt: '2026-06-05T00:00:00Z', demoStats: { appreciations: 142, views: 1980 },
    blocks: [
      H('Vấn đề', 'problem'), P('Bộ phận thu hồi chỉ biết khách có vấn đề khi khách đã quá hạn.'),
      H('Giải pháp', 'solution'), TREE('Ba lớp tín hiệu', `Cảnh báo sớm
  Hành vi trả nợ | trả trễ ngày, trả thiếu
  Giao dịch | số dư giảm, rút tiền bất thường
  Bên ngoài | khoản vay mới ở nơi khác`),
      H('Triển khai', 'execution'), TL(`Tuần 1–2 | Chọn tín hiệu | dựa trên 18 tháng dữ liệu
Tuần 3–4 | Chạy thử song song | so với kết quả thực tế
Tuần 5 | Bàn giao | danh sách hằng tuần cho đội thu hồi`),
      H('Giới hạn & đánh đổi', 'tradeoffs'), P('Danh sách quá dài thì không ai xử lý hết; ngưỡng được chọn theo năng lực đội thu hồi, không theo độ chính xác tối đa.'),
    ] }),
  d({ id: 'd_growth-exp', authorId: 'u_minh-an', slug: 'thiet-ke-thu-nghiem-tang-truong-san-pham',
    title: 'Thiết kế một thử nghiệm tăng trưởng sản phẩm',
    summary: 'Viết giả thuyết, chọn chỉ số chính và chỉ số canh gác, tính cỡ mẫu trước khi chạy, và cam kết điều kiện dừng.',
    cover: { type: 'generated', kind: 'bars', accent: 'c5', label: 'A / B' },
    category: 'product', industry: 'fintech', projectType: 'experiment', authorRole: 'Product Manager', skills: ['Thử nghiệm A/B', 'Product analytics'],
    publishedAt: '2026-05-14T00:00:00Z', demoStats: { appreciations: 121, views: 1760 },
    blocks: [
      H('Mục tiêu', 'objective'), P('Kiểm tra xem hiển thị khoản trả hằng tháng thay vì lãi suất năm có làm tăng tỷ lệ nộp hồ sơ không.'),
      H('Giải pháp', 'solution'), T('Thiết kế thử nghiệm', `Thành phần | Lựa chọn
Chỉ số chính | Tỷ lệ nộp hồ sơ
Chỉ số canh gác | Tỷ lệ hủy sau ký, khiếu nại
Cỡ mẫu | 2 × 9.000 người, phát hiện +1,5 điểm
Điều kiện dừng | Đủ cỡ mẫu, không nhìn kết quả giữa chừng`),
      H('Bài học', 'learnings'), Q('Viết ra điều kiện dừng trước khi chạy là cách rẻ nhất để không tự lừa mình.'),
    ] }),
  d({ id: 'd_unit-econ', authorId: 'u_hai-dang', slug: 'phan-tich-loi-nhuan-san-pham-va-unit-economics',
    title: 'Phân tích lợi nhuận sản phẩm và unit economics',
    summary: 'Tách lợi nhuận của một thẻ tín dụng xuống từng khách: thu nhập, chi phí vốn, rủi ro, chi phí vận hành, và tìm nhóm khách đang lỗ.',
    cover: { type: 'generated', kind: 'waterfall', accent: 'c1', label: 'Lợi nhuận / khách' },
    category: 'finance', industry: 'banking', projectType: 'analysis', authorRole: 'FP&A Analyst', skills: ['Unit economics', 'Mô hình tài chính', 'Excel'],
    publishedAt: '2026-04-22T00:00:00Z', demoStats: { appreciations: 133, views: 2050 },
    blocks: [
      H('Nghiên cứu & phân tích', 'analysis'), TREE('Lợi nhuận trên mỗi khách', `Lợi nhuận / khách / năm
  + Thu lãi
  + Phí thường niên và phí giao dịch
  − Chi phí vốn
  − Tổn thất tín dụng
  − Chi phí vận hành và thu hút khách`),
      H('Kết quả & tác động', 'results'), M(['32%', 'Khách đang lỗ', 'simulated'], ['8 tháng', 'Thời gian hoàn vốn chi phí thu hút', 'simulated']),
      H('Bài học', 'learnings'), P('Khách "tốt nhất" theo doanh thu không phải khách có lãi nhất: người trả đủ mỗi tháng gần như không tạo thu lãi.'),
    ] }),
  d({ id: 'd_market-entry', authorId: 'u_khanh-linh', slug: 'chien-luoc-tham-nhap-thi-truong-san-pham-bao-hiem',
    title: 'Chiến lược thâm nhập thị trường cho một sản phẩm bảo hiểm vi mô',
    summary: 'Ước lượng quy mô thị trường từ dưới lên, so ba kênh phân phối, và đề xuất thử nghiệm ở một tỉnh trước khi mở rộng.',
    cover: { type: 'generated', kind: 'matrix', accent: 'c7', label: 'Kênh × Thị trường' },
    category: 'strategy', industry: 'insurance', projectType: 'strategy', authorRole: 'Strategy Consultant', skills: ['Chiến lược thâm nhập thị trường', 'Nghiên cứu thị trường', 'Phỏng vấn khách hàng'],
    publishedAt: '2026-03-10T00:00:00Z', demoStats: { appreciations: 176, views: 2630 }, projectStatus: 'proposal',
    blocks: [
      H('Nghiên cứu & phân tích', 'analysis'), P('Ước lượng từ dưới lên: số hộ có thu nhập không cố định × tỷ lệ đã có tài khoản số × mức sẵn sàng chi trả từ 40 cuộc phỏng vấn.'),
      H('Ra quyết định', 'decision'), T('So sánh kênh', `Kênh | Chi phí / hợp đồng | Độ phủ | Rủi ro
Ví điện tử | Thấp | Cao | Phụ thuộc đối tác
Đại lý | Cao | Trung bình | Chất lượng tư vấn
Hợp tác xã | Trung bình | Thấp | Chậm`),
      H('Giải pháp', 'solution'), P('Đi qua ví điện tử, thử nghiệm 3 tháng ở một tỉnh, với chỉ số quyết định là tỷ lệ tái tục sau kỳ đầu.'),
    ] }),
  d({ id: 'd_forecast', authorId: 'u_ngoc-mai', slug: 'toi-uu-ton-kho-bang-du-bao-nhu-cau',
    title: 'Tối ưu tồn kho bằng dự báo nhu cầu',
    summary: 'Dự báo theo tuần cho 1.200 mã hàng, chia mã theo độ biến động, và đặt mức tồn an toàn khác nhau cho từng nhóm.',
    cover: { type: 'generated', kind: 'forecast', accent: 'c3', label: 'Dự báo tuần' },
    category: 'operations', industry: 'retail', projectType: 'analysis', authorRole: 'Operations Manager', skills: ['Dự báo nhu cầu', 'Quản lý tồn kho'],
    publishedAt: '2026-02-26T00:00:00Z', demoStats: { appreciations: 88, views: 1340 },
    blocks: [
      H('Vấn đề', 'problem'), P('Kho vừa thiếu hàng bán chạy vừa tồn hàng chậm, vì mọi mã dùng cùng một công thức đặt hàng.'),
      H('Giải pháp', 'solution'), T('', `Nhóm mã | Đặc điểm | Cách đặt hàng
Ổn định | Biến động thấp | Dự báo + tồn an toàn thấp
Mùa vụ | Có chu kỳ | Dự báo theo mùa
Bất thường | Biến động cao | Đặt theo đơn, tồn tối thiểu`),
      H('Kết quả & tác động', 'results'), M(['−22%', 'Giá trị tồn kho', 'estimated'], ['−35%', 'Số lần hết hàng', 'estimated']),
    ] }),
  d({ id: 'd_fraud', authorId: 'u_quoc-bao', slug: 'khung-ra-quyet-dinh-phat-hien-gian-lan',
    title: 'Khung ra quyết định cho phát hiện gian lận',
    summary: 'Không phải mọi cảnh báo đều đáng chặn. Ma trận chi phí giữa chặn nhầm và bỏ sót quyết định ngưỡng cho từng loại giao dịch.',
    cover: { type: 'generated', kind: 'matrix', accent: 'c6', label: 'Chặn nhầm × Bỏ sót' },
    category: 'risk', industry: 'fintech', projectType: 'policy', authorRole: 'Data Analyst', skills: ['Phát hiện gian lận', 'Python'],
    publishedAt: '2026-01-15T00:00:00Z', demoStats: { appreciations: 164, views: 2270 },
    blocks: [
      H('Ra quyết định', 'decision'), T('Ma trận chi phí', `Kết quả | Chi phí
Chặn đúng | Không mất tiền
Chặn nhầm | Khách khó chịu, có thể rời đi
Bỏ sót | Mất tiền giao dịch
Cho qua đúng | Không mất gì`),
      H('Giải pháp', 'solution'), P('Giao dịch giá trị nhỏ chỉ chặn khi điểm rất cao; giao dịch lớn thì yêu cầu xác thực thêm thay vì chặn.'),
      H('Bài học', 'learnings'), P('Độ chính xác của mô hình là câu hỏi kỹ thuật; ngưỡng chặn là câu hỏi kinh doanh.'),
    ] }),
  d({ id: 'd_digital-los', authorId: 'u_minh-an', slug: 'tai-thiet-ke-quy-trinh-giai-ngan-so',
    title: 'Tái thiết kế quy trình khởi tạo khoản vay trên ứng dụng',
    summary: 'Từ 11 màn hình xuống 6: bỏ câu hỏi đã có dữ liệu, đổi thứ tự để khách thấy kết quả sơ bộ trước khi nộp giấy tờ.',
    cover: { type: 'generated', kind: 'screens', accent: 'c2', label: '11 → 6 bước' },
    category: 'product', industry: 'lending', projectType: 'product', authorRole: 'Product Manager', skills: ['Thiết kế sản phẩm', 'Product analytics'],
    publishedAt: '2025-12-03T00:00:00Z', demoStats: { appreciations: 201, views: 3340 },
    blocks: [
      H('Nghiên cứu & phân tích', 'analysis'), P('Phễu cho thấy 38% khách rời ở màn hình chụp giấy tờ, trước khi biết mình có được vay không.'),
      H('Giải pháp', 'solution'), PR(`Số tiền và kỳ hạn | khách tự chọn
Thông tin cơ bản | điền sẵn từ tài khoản
Kết quả sơ bộ | hiện ngay
Giấy tờ | chỉ khi khách muốn đi tiếp
Ký | trên ứng dụng
Giải ngân | về tài khoản`),
      H('Kết quả & tác động', 'results'), M(['+9 điểm %', 'Tỷ lệ hoàn tất hồ sơ', 'estimated']),
    ] }),
  d({ id: 'd_funnel', authorId: 'u_gia-huy', slug: 'tang-chuyen-doi-thue-bao-qua-phan-tich-pheu',
    title: 'Tăng chuyển đổi thuê bao qua phân tích phễu',
    summary: 'Tách phễu dùng thử → trả tiền theo nguồn người dùng và tìm ra bước kích hoạt quyết định khả năng trả tiền.',
    cover: { type: 'generated', kind: 'funnel', accent: 'c5', label: 'Dùng thử → Trả tiền' },
    category: 'marketing', industry: 'software', projectType: 'experiment', authorRole: 'Marketing Analyst', skills: ['Phân tích phễu', 'SQL', 'Marketing analytics'],
    publishedAt: '2025-11-08T00:00:00Z', demoStats: { appreciations: 109, views: 1610 },
    blocks: [
      H('Nghiên cứu & phân tích', 'analysis'), PR(`Đăng ký | 100%
Kích hoạt | 41%
Dùng ngày 7 | 23%
Trả tiền | 6%`),
      H('Ra quyết định', 'decision'), P('Người tạo xong dự án đầu tiên trong ngày đầu trả tiền gấp 3 lần. Chọn tối ưu bước này thay vì tăng quảng cáo.'),
      H('Kết quả & tác động', 'results'), M(['6% → 7,8%', 'Tỷ lệ trả tiền sau dùng thử', 'estimated']),
    ] }),
  d({ id: 'd_clv', authorId: 'u_hai-dang', slug: 'mo-hinh-gia-tri-vong-doi-khach-hang',
    title: 'Mô hình giá trị vòng đời khách hàng',
    summary: 'Ước lượng giá trị vòng đời theo kênh thu hút để đặt trần chi phí thu hút khách cho từng kênh.',
    cover: { type: 'generated', kind: 'curve', accent: 'c4', label: 'CLV theo kênh' },
    category: 'finance', industry: 'banking', projectType: 'analysis', authorRole: 'FP&A Analyst', skills: ['Customer lifetime value', 'Mô hình tài chính'],
    publishedAt: '2025-10-01T00:00:00Z', demoStats: { appreciations: 95, views: 1450 },
    blocks: [
      H('Nghiên cứu & phân tích', 'analysis'), P('CLV = lợi nhuận gộp mỗi tháng × xác suất còn ở lại, chiết khấu về hiện tại, theo từng cohort kênh.'),
      H('Kết quả & tác động', 'results'), T('', `Kênh | CLV ước tính | Trần CAC đề xuất
Giới thiệu | Cao | 40% CLV
Tìm kiếm | Trung bình | 30% CLV
Mạng xã hội | Thấp | 20% CLV`),
      H('Giới hạn & đánh đổi', 'tradeoffs'), P('Cohort mới chưa đủ tuổi; giá trị dài hạn của chúng là ngoại suy.'),
    ] }),
];
