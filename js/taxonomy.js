// Fixed vocabularies. Ids are stable (stored in data); labels are UI text.

export const DISCIPLINES = [
  ['product', 'Sản phẩm'], ['business', 'Kinh doanh'], ['data', 'Dữ liệu & Phân tích'], ['finance', 'Tài chính'],
  ['risk', 'Rủi ro'], ['operations', 'Vận hành'], ['strategy', 'Chiến lược'], ['technology', 'Công nghệ'], ['marketing', 'Marketing'],
];

export const INDUSTRIES = [
  ['lending', 'Cho vay & Tín dụng'], ['banking', 'Ngân hàng & Thẻ'], ['fintech', 'Fintech & Thanh toán'], ['retail', 'Bán lẻ & Thương mại'],
  ['gaming', 'Game & Giải trí'], ['software', 'Phần mềm & SaaS'], ['education', 'Giáo dục'], ['logistics', 'Logistics & Chuỗi cung ứng'],
  ['insurance', 'Bảo hiểm'], ['other', 'Khác'],
];

export const PROJECT_TYPES = [
  ['analysis', 'Phân tích dữ liệu'], ['dashboard', 'Dashboard & BI'], ['product', 'Thiết kế sản phẩm'], ['policy', 'Chính sách & Mô hình rủi ro'],
  ['process', 'Cải tiến quy trình'], ['experiment', 'Thử nghiệm & Tăng trưởng'], ['research', 'Nghiên cứu thị trường'],
  ['strategy', 'Chiến lược kinh doanh'], ['build', 'Xây dựng phần mềm'],
];

export const LEVELS = [['junior', 'Dưới 2 năm'], ['mid', '2–5 năm'], ['senior', '5–10 năm'], ['lead', 'Trên 10 năm']];

export const STATUSES = [['completed', 'Đã hoàn thành'], ['ongoing', 'Đang thực hiện'], ['live', 'Đang vận hành'], ['proposal', 'Đề xuất']];

export const EVIDENCE = [
  ['real-public', 'Dự án thật · thông tin công khai', 'Nội dung có thể chia sẻ công khai; không chứa dữ liệu nội bộ.'],
  ['real-anonymized', 'Bài toán thật · dữ liệu mô phỏng', 'Bài toán có thật; tên, số liệu và dữ liệu đã được thay bằng dữ liệu mô phỏng.'],
  ['personal', 'Dự án cá nhân', 'Tác giả tự đặt bài toán và tự thực hiện.'],
  ['academic', 'Dự án học thuật', 'Thực hiện trong khóa học, cuộc thi hoặc nghiên cứu.'],
  ['hypothetical', 'Tình huống giả định', 'Bài toán và số liệu được dựng để minh họa cách làm.'],
];

// How a number in a metric block was obtained. Never implies independent verification.
export const BASIS = [
  ['actual', 'Kết quả thực tế'], ['simulated', 'Dữ liệu mô phỏng'], ['estimated', 'Ước tính'],
  ['proposed', 'Đề xuất, chưa triển khai'], ['self', 'Tác giả tự báo cáo'],
];

export const SORTS = [['recommended', 'Đề xuất'], ['recent', 'Mới nhất'], ['appreciated', 'Được thích nhiều'], ['viewed', 'Xem nhiều']];

export const BLOCK_TYPES = [
  ['heading', 'Tiêu đề mục'], ['paragraph', 'Đoạn văn'], ['list', 'Danh sách'], ['metric', 'Chỉ số'], ['image', 'Hình ảnh'],
  ['quote', 'Trích dẫn'], ['table', 'Bảng'], ['process', 'Sơ đồ quy trình'], ['tree', 'Cây vấn đề / chỉ số'], ['timeline', 'Mốc thời gian'],
  ['code', 'Đoạn code'], ['link', 'Liên kết ngoài'], ['document', 'Tài liệu tham chiếu'], ['divider', 'Đường phân cách'],
];

// The 13-part case-study framework. Headings may carry one of these ids.
export const SECTIONS = [
  ['summary', 'Tóm tắt', 'Dự án là gì và vì sao quan trọng?'],
  ['context', 'Bối cảnh', 'Môi trường kinh doanh lúc đó ra sao?'],
  ['problem', 'Vấn đề', 'Cụ thể cần giải quyết điều gì?'],
  ['objective', 'Mục tiêu', 'Kết quả mong đợi là gì?'],
  ['contribution', 'Phần việc của tôi', 'Bạn trực tiếp làm hoặc chịu trách nhiệm phần nào?'],
  ['analysis', 'Nghiên cứu & phân tích', 'Dữ liệu, phương pháp, công cụ nào đã dùng?'],
  ['decision', 'Ra quyết định', 'Đã cân nhắc những phương án nào, vì sao chọn phương án này?'],
  ['solution', 'Giải pháp', 'Sản phẩm, chính sách, quy trình hay mô hình được thiết kế ra sao?'],
  ['execution', 'Triển khai', 'Giải pháp được đưa vào thực tế thế nào?'],
  ['results', 'Kết quả & tác động', 'Thực tế đã quan sát được gì?'],
  ['tradeoffs', 'Giới hạn & đánh đổi', 'Ràng buộc nào còn lại, điều gì chưa giải quyết?'],
  ['learnings', 'Bài học', 'Nếu làm lại, bạn sẽ làm khác điều gì?'],
  ['evidence', 'Bằng chứng', 'Tài liệu, sơ đồ, biểu đồ, liên kết liên quan.'],
];

const maps = {};
for (const [name, list] of Object.entries({ DISCIPLINES, INDUSTRIES, PROJECT_TYPES, LEVELS, STATUSES, EVIDENCE, BASIS, SORTS, BLOCK_TYPES, SECTIONS })) {
  maps[name] = new Map(list.map(([id, label]) => [id, label]));
}
export const label = (kind, id) => maps[kind]?.get(id) ?? '';
export const has = (kind, id) => maps[kind]?.has(id) ?? false;
export const evidenceNote = id => (EVIDENCE.find(e => e[0] === id) || [])[2] || '';
