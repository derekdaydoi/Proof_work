// Real portfolio content of the site owner. Source of truth: the READMEs and docs in
// github.com/derekdaydoi/Portfolio-BI-products. Numbers in the BI projects
// come from simulated or anonymised data, as the original repositories state.
import { H, SUB, P, L, M, IMG, Q, T, PR, TREE, CODE, LINK, DOC } from './blocks.js';

const REPO = 'https://github.com/derekdaydoi/Portfolio-BI-products';
const TREE_URL = `${REPO}/tree/main`;
const BLOB_URL = `${REPO}/blob/main`;
const A = 'assets/projects';

export const owner = {
  id: 'u_hoang',
  username: 'nguyen-thai-hoang',
  displayName: 'Nguyễn Thái Hoàng',
  headline: 'Data / BI Analyst · Lending & Fintech · Data storytelling',
  role: 'Data / BI Analyst',
  bio: 'Tôi làm phân tích dữ liệu và BI, nặng về cho vay và fintech. Mỗi dự án đi trọn một mạch: pain point của người ra quyết định → cây vấn đề MECE → metric tree → làm sạch dữ liệu có nhật ký → model và DAX → dashboard → nhận định và khuyến nghị có người chịu trách nhiệm.',
  location: '',
  discipline: 'data',
  industry: 'lending',
  level: '',
  skills: ['SQL Server / T-SQL', 'Power BI', 'DAX', 'Power Query', 'Mô hình dữ liệu (star schema)', 'Làm sạch & đối soát dữ liệu', 'Phân tích rủi ro tín dụng', 'Thử nghiệm A/B', 'Cohort & retention', 'Phân tích phễu', 'Cây vấn đề MECE', 'Metric tree', 'Data storytelling'],
  links: [
    { label: 'GitHub', url: 'https://github.com/derekdaydoi' },
    { label: 'Portfolio BI trên GitHub', url: REPO },
  ],
  approach: [
    ['Làm rõ câu hỏi trước khi chạm vào dữ liệu', 'Viết lại mỗi yêu cầu thành một câu hỏi kinh doanh có người chịu trách nhiệm và có quyết định đi kèm. "Dashboard rủi ro" thành "Giám đốc Rủi ro cần biết có nên giữ chính sách duyệt mới không".'],
    ['Tách vấn đề theo MECE', 'Mỗi nhánh của cây vấn đề trả lời được bằng một nhóm chỉ số, và không có hai nhánh chồng lên nhau. Mỗi nhánh thường thành một trang dashboard.'],
    ['Khóa định nghĩa chỉ số với người dùng', 'Thống nhất mẫu số, thời điểm đo và trường hợp loại trừ trước khi viết DAX. Phần lớn tranh cãi về số liệu đến từ định nghĩa, không phải từ code.'],
    ['Làm sạch có nhật ký', 'Mỗi lỗi dữ liệu được ghi lại: số dòng ảnh hưởng, cách xử lý, vì sao không làm cách khác, tác động lên KPI nếu bỏ qua.'],
    ['Đối soát bằng nguồn độc lập', 'Không đưa số lên dashboard khi chưa khớp với một nguồn thứ hai. Phần chưa khớp thì để lộ ra, không ép cho khớp.'],
    ['Tự rà soát sau khi xong', 'Đọc lại kết luận của chính mình như một người phản biện và ghi lại lỗi đã sửa. Mỗi dự án đều có mục "Tự rà soát".'],
  ],
  demo: false,
  createdAt: '2026-11-07T00:00:00Z',
  updatedAt: '2026-12-14T00:00:00Z',
};

const pawnco = {
  id: 'p_pawnco', slug: 'pawnco-phan-tich-danh-muc-cho-vay-cam-do', rank: 1,
  title: 'PawnCo: danh mục cầm đồ tăng 68%, có an toàn và có lãi không?',
  summary: 'Từ 25 file nguồn của 5 hệ thống đến một quyết định cho Ban điều hành: SQL warehouse 3 lớp với 26 kiểm thử, model Power BI 198 measure, dashboard 7 trang có vintage, roll rate, LGD và cây chỉ số.',
  cover: { type: 'image', src: `${A}/pawnco/page1.jpg`, alt: 'Trang Tổng quan danh mục: dư nợ 91,9 tỷ, PAR30 8,45%, NPL 3,24%, lợi suất sau rủi ro 27,6%' },
  category: 'data', industry: 'lending', projectType: 'dashboard', authorRole: 'Data / BI Analyst, làm end to end',
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['SQL Server / T-SQL', 'Mô hình dữ liệu (star schema)', 'Làm sạch & đối soát dữ liệu', 'Power BI', 'DAX', 'Phân tích rủi ro tín dụng', 'Thử nghiệm A/B', 'Cây vấn đề MECE', 'Metric tree', 'Data storytelling'],
  publishedAt: '2026-11-28T09:00:00Z',
  blocks: [
    H('Tóm tắt', 'summary'),
    P('Câu hỏi của lãnh đạo: danh mục tăng 68% trong một năm. Tăng như vậy có an toàn và có lãi không, và tiền đang rò rỉ ở đâu?'),
    P('Câu trả lời: có lãi, lợi suất sau rủi ro khoảng 28%/năm. Nhưng nợ xấu hình thành rất sớm: hơn một nửa hợp đồng quá hạn 1-30 ngày trượt xuống 31-60 ngay tháng sau, và gần như không quay lại.'),
    M(['91,9 tỷ', 'Dư nợ 31/10/2026, +68% so với cùng kỳ'], ['~28%/năm', 'Lợi suất sau rủi ro'], ['52,8%', 'Dư nợ DPD 1-30 trượt xuống 31-60 sau 1 tháng'], ['6,7 lần', 'Chênh lệch chi phí / đồng thu giữa agency C và B']),
    SUB('Ba quyết định đề xuất'),
    L(['Dồn lực đòi nợ vào 30 ngày đầu.', 'Đổi hợp đồng phí của agency C, hiện đắt gấp 6,7 lần agency B trên mỗi đồng thu về.', 'Chưa mở rộng SMS mời vay lại, vì kết quả A/B chưa đủ ý nghĩa thống kê.'], true),

    H('Bối cảnh', 'context'),
    P('PawnCo là một công ty cho vay cầm cố xe máy và ô tô, khoảng 55 chi nhánh. Dữ liệu đến từ 25 file nguồn của 5 hệ thống, tổng 743 nghìn dòng: loan tape (snapshot danh mục cuối tháng), giao dịch thanh toán, hồ sơ vay, log của 3 agency đòi nợ, hệ thống cũ chạy song song 18 tháng, và một thí nghiệm SMS.'),

    H('Vấn đề', 'problem'),
    P('Người hỏi là Ban điều hành. Mỗi người có một nỗi đau riêng, nên tôi viết lại từng yêu cầu thành một câu hỏi có người chịu trách nhiệm.'),
    T('Người hỏi và câu hỏi thật', `Người hỏi | Pain point | Câu hỏi cụ thể
CEO | Tăng trưởng nhanh nhưng không biết có "mua tăng trưởng bằng rủi ro" không | Dư nợ tăng nhờ đâu? Lợi nhuận sau rủi ro còn bao nhiêu?
Giám đốc Rủi ro | PAR30 chỉ là ảnh chụp một thời điểm, không cho biết nợ xấu sinh ra ở đâu | Nới chính sách duyệt có làm lứa mới xấu đi không? Nợ trượt nhóm nhanh cỡ nào?
Trưởng phòng Thu hồi | Trả phí cho 3 agency nhưng không biết agency nào đáng tiền | Chi phí trên mỗi đồng thu về của từng agency? Bán tài sản thu lại được bao nhiêu?
Marketing | Đã chạy SMS mời vay lại, muốn mở rộng | SMS có thật sự tạo ra khách vay lại không?`),

    H('Phần việc của tôi', 'contribution'),
    P('Tôi làm toàn bộ một mình, từ đọc đề đến khuyến nghị:'),
    L(['Thiết kế và viết SQL warehouse 3 lớp raw → clean → dw, star schema 8 dimension và 9 fact, 26 kiểm thử tự động.', 'Ghi nhật ký 25 quy tắc làm sạch theo khung Phát hiện → Định lượng → Xử lý → Vì sao không làm cách khác → Tác động nếu bỏ qua.', 'Dựng model Power BI dạng PBIP/TMDL với 198 measure, review được trên GitHub.', 'Duyệt mockup trên canvas trước khi dựng, rồi làm dashboard 7 trang theo đúng thứ tự sếp hỏi.']),

    H('Nghiên cứu & phân tích', 'analysis'),
    SUB('Cây vấn đề MECE'),
    P('Câu hỏi gốc của CEO được tách thành 4 nhánh không chồng lấn. Mỗi nhánh tương ứng một trang dashboard.'),
    TREE('Cây vấn đề', `Tăng trưởng 68%: an toàn và có lãi không?
  Tăng nhờ đâu? | trang Tăng trưởng
    Số hồ sơ
    Tỷ lệ duyệt
    Khoản vay bình quân
  Chất lượng có xấu đi? | trang Chất lượng
    Vintage theo lứa
    PAR30 / NPL theo tháng
  Mất bao nhiêu khi vỡ nợ? | trang Rủi ro
    Roll rate, cure rate
    Thu hồi tài sản, LGD
  Thu tiền có hiệu quả? | trang Thu hồi, Chiến dịch
    Chi phí / đồng thu theo agency
    Uplift SMS và khoảng tin cậy`),
    SUB('Metric tree: chỉ số đích và đòn bẩy'),
    P('Chỉ số đích là lợi nhuận sau rủi ro: thu lãi phí trừ tổn thất tín dụng ròng. Mỗi nút con cộng hoặc nhân ra nút cha, nên lãnh đạo lần theo được đòn bẩy nào đang kéo con số. Cây này được dựng thành trang 7 của dashboard.'),
    TREE('Metric tree, 10 tháng 2026', `Lợi nhuận sau rủi ro | 17,1 tỷ
  + Thu lãi phí | 20,2 tỷ
    Dư nợ bình quân | 73,8 tỷ
      + Giải ngân | 138,6 tỷ
        Số hồ sơ | 7.945
        × Tỷ lệ duyệt | 77,4%
        × Khoản vay bình quân | 23,4 triệu
      − Thu gốc | 108,0 tỷ
    × Lợi suất | 32,9%/năm
  − Tổn thất ròng | 3,1 tỷ
    Dư nợ bị xóa | 9,1 tỷ
      Roll 1-30 → 31-60
      DPD >90 → xóa nợ
    − Thu hồi | 6,0 tỷ
      Thu hồi khi bán tài sản
      Tỷ lệ mất tài sản`),
    IMG(`${A}/pawnco/page7.jpg`, 'Trang Cây chỉ số trong dashboard Power BI', 'Cây chỉ số dựng thành trang cuối của dashboard.'),
    SUB('Kinh nghiệm domain đưa vào phân tích'),
    P('Những điểm này tôi biết từ thực tế làm phân tích cho vay. Bỏ qua thì số trên dashboard sẽ sai một cách khó phát hiện.'),
    L(['Dư nợ là số dư (semi-additive): cộng được theo chi nhánh, nhưng không cộng qua các tháng.',
      'Tỷ lệ duyệt tính trên hồ sơ đã có quyết định. Khách tự hủy không vào mẫu số; tính sai chỗ này lệch khoảng 3 điểm %.',
      'Vintage chỉ hợp lệ khi lứa đủ tuổi. Ô của lứa chưa đủ tháng tuổi để trống, không hiện 0%. Lứa giải ngân trước khi có snapshot bị cắt dữ liệu bên trái (left-censoring), nên chỉ đưa vào từ lứa 2025Q1.',
      'Roll rate trả lời câu hỏi mà vintage không trả lời được: nợ đang trượt nhanh cỡ nào ở thời điểm hiện tại. Báo cáo rủi ro tốt cần cả hai.',
      'Cầm đồ khác tín chấp ở tài sản đảm bảo. Tổn thất thật là LGD sau khi bán tài sản, không phải dư nợ bị xóa.',
      'A/B phải đo theo nhóm được phân công (intention-to-treat). 32 khách nhóm đối chứng vẫn nhận SMS do lỗi vận hành được giữ nguyên trong nhóm; bản loại họ ra chỉ dùng để kiểm tra độ nhạy.']),
    T('Định nghĩa chỉ số và bẫy cần tránh', `Chỉ số | Định nghĩa | Bẫy cần tránh
Dư nợ | Gốc còn lại của hợp đồng đang hoạt động tại tháng chốt cuối | Cộng qua các tháng ra số vô nghĩa
PAR30 / NPL | Dư nợ quá hạn >30 / >90 ngày trên tổng dư nợ | Dư nợ tăng nhanh pha loãng PAR30; phải xem kèm vintage
Tỷ lệ duyệt | Duyệt / hồ sơ đã có quyết định | Đưa khách tự hủy vào mẫu số
Vintage bad % | % hợp đồng của lứa từng quá hạn 30+ tính đến tháng tuổi n | Hiện 0% cho lứa chưa đủ tuổi
Roll rate | % dư nợ ở nhóm A cuối tháng trước chuyển sang nhóm B cuối tháng này | Gộp hợp đồng "rời dữ liệu" vào "tất toán"
LGD | 1 − (tiền bán tài sản ròng + khách tự trả) / dư nợ tại ngày xóa nợ | Bỏ qua các ca không thu hồi được tài sản
Chi phí / đồng thu | Phí agency / tiền thu trong khoảng thời gian agency tác nghiệp | Tính cả lượt gọi sau khi khách đã trả`),

    H('Ra quyết định', 'decision'),
    SUB('Lỗi dữ liệu: phát hiện, xử lý, và cái giá nếu bỏ qua'),
    T('', `Lỗi | Phát hiện bằng | Xử lý | Nếu bỏ qua
Hệ thống cũ đếm DPD lớn hơn hệ thống mới đúng 1 ngày | So từng hợp đồng trên 3.793 cặp ở các tháng chồng lấn | Trừ 1 khi DPD > 0 | PAR30 có bước nhảy giả đúng tháng chuyển hệ thống
1.292 giao dịch trùng do cổng thanh toán retry | GROUP BY TXN_ID HAVING COUNT(*) > 1 | Bỏ trùng bằng ROW_NUMBER(), bản thừa vào kho cách ly | Tiền thu bị thổi phồng
Mã chi nhánh PGD047 không có trong bảng ánh xạ | LEFT JOIN rồi đếm dòng NULL | Gắn chi nhánh theo hợp đồng | INNER JOIN làm mất cả một chi nhánh mà không báo lỗi
Hợp đồng vay 10 triệu ghi giá trị tài sản 18 đồng | Lộ ra khi tính LTV (1 dòng LTV = 555.555) | LTV = NULL khi tài sản < 1 triệu | LTV trung bình toàn danh mục vô nghĩa
899 hợp đồng đang trong hạn biến mất khỏi loan tape | Đối chiếu tháng sau với tháng trước | Tách thành trạng thái "Rời tape" | Tỷ lệ tất toán đẹp giả, che một lỗ hổng trích xuất`),
    SUB('Quyết định mô hình và phương án bị loại'),
    T('', `Quyết định | Lý do | Phương án bị loại
Star schema, dim làm phẳng | Ít JOIN, công cụ BI hiểu tốt nhất, người dùng dễ đọc | Snowflake: tiết kiệm vài KB, đổi lại thêm JOIN ở mọi truy vấn
Dòng "Không rõ" khóa -1 trong mọi dim | Fact không bao giờ có khóa NULL, tổng theo chiều luôn bằng tổng công ty | Để NULL: mỗi báo cáo tự nhớ dùng LEFT JOIN, sớm muộn có người quên
Ba loại fact cho ba loại câu hỏi | Snapshot, giao dịch và vòng đời có luật cộng khác nhau | Một bảng phẳng to: cộng nhầm số dư qua các tháng
Ngưỡng DPD nằm trong dim_dpd_bucket | Đổi định nghĩa một chỗ, mọi báo cáo theo | CASE WHEN rải trong từng truy vấn, mỗi người một ngưỡng
Giữ cả cặp giao dịch đảo, gắn cờ is_reversed | Tổng tự triệt tiêu mà vẫn còn dấu vết kiểm toán | Xóa cặp giao dịch: mất dấu vết`),
    Q('Phần lớn tranh cãi về số liệu đến từ định nghĩa, không phải từ code.', 'Nguyên tắc làm việc trong dự án'),

    H('Giải pháp', 'solution'),
    PR(`Raw | Mọi cột là chữ, nạp file không bao giờ hỏng
Clean | Đúng kiểu, đúng khóa, 1 nguồn = 1 bảng, lỗi vào audit
DW | Star schema 8 dim, 9 fact, có FOREIGN KEY
Kiểm thử | 26 test; trượt một là build dừng
Model PBI | 198 measure, PBIP/TMDL
Dashboard | 7 trang theo thứ tự sếp hỏi`),
    CODE('DAX', `-- Dư nợ: semi-additive, lấy đúng tháng chốt cuối cùng trong ngữ cảnh
Dư nợ =
VAR _lastKey = MAX ( fact_loan_month[month_date_key] )
RETURN
    CALCULATE (
        SUM ( fact_loan_month[os] ),
        KEEPFILTERS ( fact_loan_month[status_group] = "ACTIVE" ),
        fact_loan_month[month_date_key] = _lastKey
    )

-- Roll rate: mỗi dòng của ma trận (trạng thái đầu kỳ) cộng đúng 100%
Roll rate % (theo dư nợ) =
DIVIDE (
    SUM ( fact_dpd_transition[os_from] ),
    CALCULATE ( SUM ( fact_dpd_transition[os_from] ), REMOVEFILTERS ( dim_roll_to ) )
)`, 'Hai measure tiêu biểu trong 198 measure của model.'),
    P('Mỗi trang dashboard trả lời đúng một nhánh của cây MECE, và tiêu đề trang là một câu kết luận có số, không phải tên biểu đồ. Màu có ngữ nghĩa và dùng nhất quán trên 7 trang; dòng so sánh trên thẻ KPI đổi màu theo hướng tốt hay xấu của chỉ số, không theo dấu tăng giảm: PAR30 tăng thì đỏ, dư nợ tăng thì xanh.'),
    IMG(`${A}/pawnco/page2.jpg`, 'Trang Tăng trưởng của dashboard', 'Tăng trưởng: ít hồ sơ hơn nhưng duyệt nhiều hơn, 63,7% → 77,4%.'),
    IMG(`${A}/pawnco/page3.jpg`, 'Trang Chất lượng với ma trận vintage', 'Chất lượng: lứa sau tốt hơn lứa trước; duyệt rộng hơn chưa làm lứa mới xấu đi.'),
    IMG(`${A}/pawnco/page4.jpg`, 'Trang Rủi ro với ma trận roll rate và LGD', 'Rủi ro: nợ xấu sinh ra ở bước 1-30 → 31-60; bán tài sản thu 86% nhưng 15% ca mất tài sản.'),
    IMG(`${A}/pawnco/page5.jpg`, 'Trang Thu hồi so sánh 3 agency', 'Thu hồi: từ 04/2026 giải ngân luôn vượt tiền thu; agency C đắt gấp 6,7 lần B.'),
    IMG(`${A}/pawnco/page6.jpg`, 'Trang Chiến dịch SMS với khoảng tin cậy', 'Chiến dịch: uplift +3,1 điểm % nhưng khoảng tin cậy 95% vẫn chứa 0.'),

    H('Kết quả & tác động', 'results'),
    P('Kết quả ở đây là phát hiện và khuyến nghị trên dữ liệu mô phỏng, chưa phải tác động đo được sau triển khai.'),
    L(['Dư nợ 91,9 tỷ, tăng 68% so với cùng kỳ. PAR30 về 8,45% từ đỉnh 22,9% (02/2025); NPL 3,24%.',
      'Tăng trưởng đến từ nới duyệt, không đến từ thêm khách: số hồ sơ đi ngang khoảng 800/tháng, tỷ lệ duyệt tăng 13,7 điểm %.',
      'Nới duyệt chưa làm xấu lứa mới: lứa 2026Q1 có 12,1% hợp đồng từng quá hạn 30+ ở tháng tuổi 6, ngang lứa trước. Cần theo dõi tới tháng tuổi 12.',
      'Nợ xấu hình thành sớm và gần như một chiều: 53–65% dư nợ DPD 1-30 rơi xuống 31-60 sau một tháng; cure rate chỉ khoảng 10%.',
      'Bán tài sản thu 86% dư nợ, nhưng 15% ca xe máy không thu hồi được tài sản, nên LGD 26%.',
      'SMS chưa chứng minh được tác dụng: uplift +3,1 điểm %, khoảng tin cậy −0,1 → +6,3; nhóm đối chứng chỉ chiếm 21% mẫu.']),
    T('Khuyến nghị có người chịu trách nhiệm', `# | Hành động | Người phụ trách | Đo bằng
1 | Dồn lực đòi nợ vào 30 ngày đầu: nhắc trước hạn, gọi trong 7 ngày đầu quá hạn | Trưởng phòng Thu hồi | Roll 1-30 → 31-60 (hiện 52,8%)
2 | Chuyển agency C sang tính phí theo % tiền thu, hoặc dồn hồ sơ sang B | Trưởng phòng Thu hồi | Chi phí / đồng thu
3 | Chạy lại A/B SMS với nhóm đối chứng 50%, gộp nhiều đợt trước khi kết luận | Marketing | Khoảng tin cậy không chứa 0
4 | Xem lại định giá xe máy và quy trình giữ tài sản | Giám đốc Rủi ro | Tỷ lệ mất tài sản, LGD`),

    H('Giới hạn & đánh đổi', 'tradeoffs'),
    L(['Lợi nhuận ở đây là lợi suất sau rủi ro, chưa trừ chi phí vốn, chi phí vận hành và dự phòng, vì dữ liệu chưa có ba khoản này.',
      'Cầu nối dư nợ 2026 còn lệch 1,9 tỷ (khoảng 2%) chưa giải thích được. Tôi để lộ phần lệch trên dashboard thay vì ép cho khớp.',
      'Warehouse nạp lại toàn bộ mỗi lần chạy (khoảng 1 phút) và dùng SCD loại 1. Dữ liệu lớn hơn nhiều lần thì cần nạp tăng dần và giữ lịch sử thuộc tính.']),

    H('Bài học', 'learnings'),
    P('Trong lúc dựng tôi đã tìm ra và sửa ba lỗi của chính mình:'),
    L(['Vintage hiện 0% cho các lứa cũ, do lứa giải ngân trước khi có snapshot bị cắt dữ liệu. Bài học: kiểm tra độ phủ dữ liệu của từng lứa trước khi vẽ.',
      'Đo SMS sai phương pháp: lúc đầu loại khách bị nhiễm khỏi kết quả chính thay vì đo theo nhóm được phân công. Bài học: chốt phương pháp đo trước khi nhìn kết quả.',
      'Hiểu sai cờ is_after_paid (lượt tác nghiệp sau khi khách đã trả, không tính phí). Bài học: hỏi ý nghĩa nghiệp vụ của mọi cờ trước khi dùng.']),

    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/01-pawnco-lending-analytics`, 'Thư mục dự án trên GitHub', 'README đầy đủ, SQL, model Power BI dạng chữ, ảnh từng trang'),
    DOC('Nhật ký quyết định làm sạch (DECISIONS.md)', `${BLOB_URL}/01-pawnco-lending-analytics/docs/DECISIONS.md`, '25 quy tắc làm sạch, 10 quyết định mô hình, 19 kiểm thử'),
    DOC('Dashboard PDF, 7 trang', `${BLOB_URL}/01-pawnco-lending-analytics/dashboard/PawnCo%20Analysis.pdf`, 'Bản xem nhanh của báo cáo Power BI'),
    LINK(`${TREE_URL}/01-pawnco-lending-analytics/sql`, 'SQL warehouse', 'Chạy build_all_in_one.sql trên SQL Server 2022: kết quả đúng là 26 dòng passed = 1'),
  ],
};

const market = {
  id: 'p_market', slug: 'market-expansion-mo-rong-thi-truong-nao', rank: 2,
  title: 'Market Expansion: năm tới đổ ngân sách vào thị trường nào?',
  summary: 'Chấm 7 thị trường theo quy mô × tăng trưởng × biên lợi nhuận rồi đi xuống sản phẩm và agent, để mỗi khuyến nghị có địa chỉ cụ thể. Kèm phần tự rà soát: ba nhận định sai của bản gốc đã được sửa.',
  cover: { type: 'image', src: `${A}/market/page1.jpg`, alt: 'Trang Performance Overview của dashboard Market Expansion' },
  category: 'strategy', industry: 'retail', projectType: 'research', authorRole: 'Data / BI Analyst',
  projectStatus: 'completed', evidenceClassification: 'personal',
  skills: ['Power BI', 'Power Query', 'DAX', 'Metric tree', 'Data storytelling'],
  publishedAt: '2026-11-28T08:00:00Z',
  blocks: [
    H('Tóm tắt', 'summary'),
    P('CEO có ngân sách hạn chế và không muốn rải đều cho 7 thị trường. Câu trả lời: mở rộng EU và APAC (lớn, tăng nhanh, biên trên 12%); sửa EMEA trước khi đầu tư thêm; xử lý nhóm hàng Tables đang lỗ ở cả 4 thị trường lớn.'),
    M(['+47,4%', 'Tăng trưởng EMEA, nhanh nhất'], ['5,4%', 'Biên lợi nhuận EMEA, thấp nhất'], ['−8,5%', 'Biên của nhóm hàng Tables']),
    H('Bối cảnh', 'context'),
    P('Dữ liệu công khai Global Superstore 2011–2014: 3 file CSV gồm Orders (51.290 dòng, 25.035 đơn), People (13) và Returns (1.172). Đây là dự án cá nhân, đặt trong vai một công ty bán lẻ toàn cầu.'),
    H('Vấn đề', 'problem'),
    T('', `Người hỏi | Pain point
CEO | Không muốn rải ngân sách đều cho 7 thị trường
Giám đốc sản phẩm | Doanh thu tăng nhưng lợi nhuận không theo
Giám đốc bán hàng | Thưởng agent theo doanh thu, không biết ai bán mà không lãi`),
    H('Nghiên cứu & phân tích', 'analysis'),
    P('Mỗi thị trường được chấm theo 3 trục: quy mô × tăng trưởng × biên lợi nhuận. Sau đó đi từ thị trường xuống sản phẩm và agent.'),
    TREE('Cây vấn đề', `Năm tới mở rộng thị trường nào?
  Thị trường
    Quy mô · Tăng trưởng · Biên
  Sản phẩm
    Nhóm hàng lỗ
  Agent
    Doanh thu và biên theo agent`),
    TREE('Metric tree', `Lợi nhuận | 1,47M
  Doanh thu | 12,64M
    Số đơn | 25.035
    × Giá trị đơn | ≈ 505
  × Biên | 11,6%`),
    P('Power Query ép kiểu và bỏ Postal Code (thiếu ngoài US); bảng ngày viết bằng DAX; Orders là fact trong star schema. Field parameter cho phép đổi chiều phân tích và chỉ số ngay trên biểu đồ.'),
    H('Ra quyết định', 'decision'),
    T('Định vị từng thị trường, 2014 so với 2013', `Thị trường | Tỷ trọng | Tăng trưởng | Biên | Định vị
APAC | 28,4% | +24,1% | 12,2% | Mở rộng
EU | 23,2% | +36,8% | 12,7% | Mở rộng
US | 18,2% | +20,6% | 12,5% | Duy trì
LATAM | 17,1% | +16,2% | 10,2% | Theo dõi
EMEA | 6,4% | +47,4% | 5,4% | Sửa trước khi mở rộng
Africa | 6,2% | +23,6% | 11,3% | Duy trì
Canada | 0,5% | +20,9% | 26,6% | Quá nhỏ`),
    P('EMEA là bẫy: tăng nhanh nhất nhưng biên thấp nhất. Mẫu hình này lặp lại ở cấp agent: một agent ở Đông Nam Á tăng +43% nhưng biên chỉ 2%. Vì thế khuyến nghị không dừng ở "tăng trưởng cao thì đầu tư".'),
    H('Giải pháp', 'solution'),
    P('Dashboard 5 trang theo hình kim tự tháp: Tổng quan → Thị trường → Sản phẩm → Agent → Kết luận. Một tông xanh lá cho dữ liệu; đỏ chỉ dùng cho trả hàng và chỉ số giảm.'),
    IMG(`${A}/market/page2.jpg`, 'Trang so sánh các thị trường', ''),
    IMG(`${A}/market/page3.jpg`, 'Trang phân tích sản phẩm', ''),
    IMG(`${A}/market/page5.jpg`, 'Trang kết luận và khuyến nghị', ''),
    H('Kết quả & tác động', 'results'),
    L(['Dồn ngân sách mở rộng vào EU và APAC.', 'EMEA: rà chiết khấu và cơ cấu nhóm hàng; mục tiêu biên về 11–12%.', 'Tables: chỉnh giá và phí vận chuyển, hoặc thu hẹp ở thị trường lỗ nặng.', 'Thưởng agent theo lợi nhuận, không chỉ doanh thu.', 'Gán người phụ trách EMEA (806K doanh thu chưa có agent).'], true),
    H('Bài học', 'learnings'),
    P('Bản dashboard gốc có ba nhận định sai trên trang Insight. Khi rà lại, tôi sửa và giữ cả bản gốc lẫn bản sửa để thấy rõ chỗ sai.'),
    T('Tự rà soát', `Bản gốc | Kiểm lại
"APAC và LATAM tăng mạnh nhất" | EMEA (+47%) và EU (+37%) dẫn đầu; LATAM thấp nhất
"Phones + Copiers > 50% doanh thu" | Thực tế 25,4%
"Phones biên cao hơn Copiers" | Ngược lại: 12,7% < 17,1%`),
    L(['Lỗi model: People ghi "AMEA", Orders ghi "EMEA", nên 806K doanh thu không gắn được agent.', '"Total Orders" đang là SUM(Quantity), không phải số đơn.', 'Tỷ lệ trả hàng đúng là 4,7% (chia theo đơn), không phải 2,3%.']),
    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/02-market-expansion-decision`, 'Thư mục dự án trên GitHub', 'README, file Power BI, Power Query và DAX'),
    DOC('Dashboard PDF, 5 trang', `${BLOB_URL}/02-market-expansion-decision/dashboard/Market%20Expansion%20Decision%20Dashboard.pdf`),
  ],
};

const game = {
  id: 'p_game', slug: 'game-analysis-doanh-thu-nam-trong-tay-vai-nguoi', rank: 3,
  title: 'Game Analysis: người chơi đông, nhưng doanh thu nằm trong tay vài người',
  summary: 'Doanh thu 81M từ 3.346 người chơi có bền không? Phễu active → payer → doanh thu và retention theo tuổi người chơi cho thấy 8 người tạo 75% doanh thu và người mới gần như không ở lại.',
  cover: { type: 'image', src: `${A}/game/page1.jpg`, alt: 'Trang Overview của dashboard Game Analysis' },
  category: 'data', industry: 'gaming', projectType: 'analysis', authorRole: 'Data Analyst (freelance)',
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['Power BI', 'Power Query', 'DAX', 'Cohort & retention', 'Phân tích phễu', 'Data storytelling'],
  publishedAt: '2026-11-28T07:00:00Z',
  blocks: [
    H('Tóm tắt', 'summary'),
    P('Head of Product / LiveOps hỏi: nên kéo người mới hay giữ người cũ? Câu trả lời là doanh thu chưa bền: chỉ 2,2% người chơi trả tiền, 8 người tạo 75% doanh thu, và khoảng 89% doanh thu đến từ người chơi đã vào game hơn 30 ngày.'),
    M(['2,2%', 'Người chơi trả tiền (75 payer)'], ['75%', 'Doanh thu từ 8 payer'], ['12,6%', 'Retention ngày 7 của người mới']),
    H('Bối cảnh', 'context'),
    P('Dự án freelance cho một công ty game (không nêu tên), tháng 06/2023. Dữ liệu trong portfolio là dữ liệu mẫu mô phỏng lại công việc: 2 sheet đăng nhập (15.840 dòng) và giao dịch (802 dòng).'),
    H('Vấn đề', 'problem'),
    L(['Doanh thu đến từ ai?', 'Người mới có ở lại không?', 'Nút thắt nằm ở traffic hay chuyển đổi?', 'Kênh thanh toán nào quan trọng?']),
    H('Nghiên cứu & phân tích', 'analysis'),
    P('Chỉ có một tháng dữ liệu, nên tôi nhìn theo tuần và theo tuổi người chơi (D0-7, D8-30, D31+), rồi dựng phễu active → payer → doanh thu.'),
    TREE('Metric tree', `Doanh thu | 81,06M
  Người chơi active | 3.346
    Người mới | 2.092
      Retention D1 | 30,8%
      Retention D7 | 12,6%
  × Payer CVR | 2,2%
  × ARPPU | 1,08M`),
    P('Power Query xóa trùng đăng nhập theo (ngày, người chơi), gắn cờ giao dịch hợp lệ (đủ mã, số tiền > 0, có ngày) và nhóm tuổi người chơi lúc trả tiền. Hai fact nối một bảng ngày chung.'),
    H('Ra quyết định', 'decision'),
    P('Số bình quân đang che sự thật: payer trung vị chi 100K trong khi ARPPU 1,08M. Vì vậy tôi trình bày theo phân phối và theo nhóm, không theo trung bình. Màu theo nguyên tắc "xám hết, chỉ tô cái cần nhìn".'),
    IMG(`${A}/game/page3.jpg`, 'Trang Monetization', ''),
    IMG(`${A}/game/page4.jpg`, 'Trang Revenue & Risk', ''),
    H('Kết quả & tác động', 'results'),
    L(['CVR 2,2%, dao động 1,9–2,6% theo tuần: người chơi tăng nhưng payer không tăng theo.', '20% payer tạo 89% doanh thu.', 'Người chơi dưới 7 ngày chỉ đóng góp 2,5% doanh thu.', 'Retention D1 30,8%, D7 12,6%, D14 8,3%. Tuần 2 có nhiều người mới nhất (730) nhưng D7 chỉ 5%.', 'Ví điện tử chiếm 47% doanh thu; chuyển khoản chỉ 7 người nhưng 27%: đây là kênh của nhóm cá voi.']),
    T('Khuyến nghị', `Hành động | Vì sao
VIP cho khoảng 20 người chi nhiều nhất | Mất một người là mất 5–24% doanh thu
Gói nạp đầu giá thấp trong 7 ngày đầu | Người mới gần như chưa trả tiền
Quà đăng nhập, nhiệm vụ tuần đầu | Nâng D1, D7
Kênh thanh toán dự phòng | Ví điện tử và chuyển khoản gánh phần lớn doanh thu`),
    H('Bài học', 'learnings'),
    L(['"Người chơi giảm ở tuần 5" là ảo giác: tuần 5 chỉ có 2 ngày. Phải so bằng bình quân mỗi ngày.', 'Bản gốc bỏ sót ý chính: gần 90% doanh thu đến từ người chơi trên 30 ngày.', '2 mã giao dịch bị trùng làm doanh thu thừa 166.667 đ (0,2%); cần xóa trùng theo transaction_id.']),
    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/03-game-analysis`, 'Thư mục dự án trên GitHub', 'README, file Power BI, Power Query và DAX'),
    DOC('Dashboard PDF, 5 trang', `${BLOB_URL}/03-game-analysis/dashboard/Dashboard%20Game%20Analysis.pdf`),
  ],
};

const outbound = {
  id: 'p_outbound', slug: 'outbound-telesales-lead-roi-o-khau-nao', rank: 4,
  title: 'Outbound Telesales: lead rơi ở khâu nào trong phễu gọi điện?',
  summary: 'Gọi nhiều hơn nhưng khách kích hoạt thẻ không tăng. Chốt định nghĩa cửa sổ ghi nhận trước, gắn mọi chỉ số vào đúng một bước phễu, và tìm ra chỗ mất nhiều nhất: chỉ 23% khách nhấc máy đi tới trao đổi tích cực.',
  cover: { type: 'image', src: `${A}/outbound/page1.jpg`, alt: 'Trang Overview của dashboard Outbound Telesales' },
  category: 'operations', industry: 'banking', projectType: 'dashboard', authorRole: 'BI Analyst',
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['Power BI', 'DAX', 'Phân tích phễu', 'Metric tree', 'Data storytelling'],
  publishedAt: '2026-11-28T06:00:00Z',
  blocks: [
    H('Tóm tắt', 'summary'),
    P('Trưởng phòng telesales hỏi: lead rơi ở đâu, agent nào cần kèm? Khách nhấc máy không phải vấn đề (65,9%). Chỗ mất nhiều nhất là từ nhấc máy đến trao đổi tích cực (22,9%). Tỷ lệ kích hoạt giữa các agent chênh 4 lần.'),
    M(['65,9%', 'Lead khai thác nhấc máy'], ['22,9%', 'Người nhấc máy đi tới trao đổi tích cực'], ['0,87–3,68%', 'Tỷ lệ kích hoạt giữa các agent']),
    H('Bối cảnh', 'context'),
    P('Báo cáo cho một bộ phận telesales thẻ tín dụng. Pipeline: Excel → Power BI dataset trên Power BI Service → report live connection. Số liệu trong portfolio đã được thay bằng số giả; không có file .pbix vì report nối trực tiếp tới dataset nội bộ.'),
    H('Vấn đề', 'problem'),
    T('', `Người dùng | Pain point
Trưởng phòng | Báo cáo Excel làm tay, mỗi team tính một kiểu
Team lead | Không biết agent nào cần kèm
Quản lý chiến dịch | Không biết nguồn lead nào đáng tiền`),
    H('Ra quyết định', 'decision'),
    P('Việc đầu tiên là chốt định nghĩa. Trang Rules ghi rõ cửa sổ ghi nhận (mở thẻ 0–90 ngày; kích hoạt, chi tiêu, thấu chi 0–60 ngày sau cuộc gọi), để agent không được tính công cho khách tự kích hoạt. Sau đó mọi chỉ số được gắn vào đúng một bước của phễu, mỗi bước dùng bước liền trước làm mẫu số.'),
    PR(`Lead khai thác | 77.586
Nhấc máy | 51.151 · 65,9% lead
Trao đổi tích cực | 11.729 · 22,9% người nhấc máy
Kích hoạt | 1.308 · 11,2% trao đổi tích cực`),
    T('Mẫu số của từng chỉ số', `Chỉ số trên dashboard | Mẫu số
% Pickup, % Call Active, % Actived KT | Lead khai thác
% Actived PG | Lead phân giao
Actived in CA | Khách trao đổi tích cực`),
    H('Giải pháp', 'solution'),
    P('6 trang: Overview → Lead Sources → Telesales → Service → Sale Tool (từng agent) → Rules. Navy cho khung, cam cho dữ liệu; xanh và đỏ chỉ dùng cho chiều thay đổi so với tháng trước. Ngưỡng ghi thẳng vào tiêu đề, ví dụ "% Pickup (min 50%)".'),
    IMG(`${A}/outbound/page3.jpg`, 'Trang Telesales', ''),
    IMG(`${A}/outbound/page5.jpg`, 'Trang Sale Tool theo từng agent', ''),
    H('Kết quả & tác động', 'results'),
    L(['Nút thắt là chất lượng hội thoại: 77% người nhấc máy không đi tới trao đổi tích cực.', 'Nhấc máy không phân biệt được agent giỏi và yếu (mọi agent 50–66%); trao đổi tích cực và chốt mới tạo ra khoảng cách 4 lần.', 'Nguồn lead co lại: lead phân giao giảm từ 58K (12/2025) xuống 28K (02/2026).', 'Nhánh Service xuống dưới ngưỡng: nhấc máy từ 54% còn 36%, dấu hiệu danh sách số điện thoại kém.']),
    L(['Chuẩn hóa kịch bản 30 giây đầu theo agent giỏi nhất.', 'Chấm KPI agent bằng % kích hoạt trên lead khai thác, không bằng số cuộc gọi.', 'Làm sạch danh sách lead nhánh Service trước khi phân giao tiếp.', 'Bổ sung nguồn lead mới.'], true),
    H('Bài học', 'learnings'),
    L(['Một số trục tháng sắp theo giá trị, không theo thời gian; cần sắp theo cột năm-tháng dạng số.', 'Tháng 03/2026 chỉ có dữ liệu tới ngày 10, nên cột tháng 3 thấp không phải là sụt giảm.', 'Biểu đồ Overview có 7 series trên 2 trục, quá dày; nên tách phễu và xu hướng.']),
    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/04-outbound-telesales`, 'Thư mục dự án trên GitHub', 'README và ảnh từng trang'),
    DOC('Dashboard PDF, 6 trang', `${BLOB_URL}/04-outbound-telesales/dashboard/OB_Sale%20Dashboard_2026.pdf`),
  ],
};

export const ownerProjects = [pawnco, market, game, outbound].map(p => ({ ...p, authorId: owner.id }));
