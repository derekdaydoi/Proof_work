// Real portfolio content of the site owner. Source of truth: the READMEs and docs in
// github.com/derekdaydoi/Portfolio-BI-products. Numbers in the BI projects
// come from simulated or anonymised data, as the original repositories state.
import { H, SUB, P, L, M, IMG, T, PR, TREE, CODE, LINK, DOC, HYP } from './blocks.js';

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

// ---------------------------------------------------------------------------
// Every case study follows the same reading path, so a recruiter can compare them:
// Tóm tắt → Đề bài → Chẻ bài toán → Metric tree → Dữ liệu → SQL → DAX → Dashboard
// → Kết luận → Tự rà soát → Bằng chứng. Code is quoted from the repository (shortened,
// never rewritten); "notes" explain why it is written that way.
// ---------------------------------------------------------------------------

const pawnco = {
  id: 'p_pawnco', slug: 'pawnco-phan-tich-danh-muc-cho-vay-cam-do', rank: 1,
  title: 'PawnCo: danh mục cầm đồ tăng 68%, có an toàn và có lãi không?',
  summary: 'Từ 25 file nguồn của 5 hệ thống đến một quyết định cho Ban điều hành: SQL warehouse 3 lớp với 26 kiểm thử, model Power BI 198 measure, dashboard 7 trang có vintage, roll rate, LGD và cây chỉ số.',
  cover: { type: 'image', src: `${A}/pawnco/page1.jpg`, alt: 'Trang Tổng quan danh mục: dư nợ 91,9 tỷ, PAR30 8,45%, NPL 3,24%, lợi suất sau rủi ro 27,6%' },
  category: 'data', industry: 'lending', projectType: 'dashboard', authorRole: 'Data / BI Analyst, làm một mình từ đầu đến cuối',
  tools: 'SQL Server 2022 · Power BI (PBIP/TMDL) · DAX', dataNote: '743 nghìn dòng từ 25 file, 5 hệ thống · dữ liệu mô phỏng',
  inside: ['Logic tree', 'Giả thuyết', 'Metric tree', 'Làm sạch dữ liệu', 'SQL', 'Kiểm thử', 'DAX', 'Dashboard'],
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['SQL Server / T-SQL', 'Mô hình dữ liệu (star schema)', 'Làm sạch & đối soát dữ liệu', 'Power BI', 'DAX', 'Phân tích rủi ro tín dụng', 'Thử nghiệm A/B', 'Cây vấn đề MECE', 'Metric tree', 'Data storytelling'],
  publishedAt: '2026-11-28T09:00:00Z',
  blocks: [
    H('Tóm tắt', 'brief'),
    P('Câu hỏi của lãnh đạo: danh mục tăng 68% trong một năm. Tăng như vậy có an toàn và có lãi không, và tiền đang rò rỉ ở đâu?'),
    P('Câu trả lời: có lãi, lợi suất sau rủi ro khoảng 28%/năm. Nhưng nợ xấu hình thành rất sớm: hơn một nửa dư nợ quá hạn 1-30 ngày trượt xuống 31-60 ngay tháng sau, và gần như không quay lại.'),
    M(['91,9 tỷ', 'Dư nợ 31/10/2026, +68% so với cùng kỳ'], ['~28%/năm', 'Lợi suất sau rủi ro'], ['52,8%', 'Dư nợ DPD 1-30 trượt xuống 31-60 sau 1 tháng'], ['6,7 lần', 'Chênh lệch chi phí / đồng thu giữa agency C và B']),

    H('Đề bài', 'brief'),
    P('PawnCo cho vay cầm cố xe máy và ô tô, khoảng 55 chi nhánh. Người hỏi là Ban điều hành, mỗi người một nỗi đau. Việc đầu tiên tôi làm không phải mở dữ liệu, mà là viết lại từng yêu cầu thành một câu hỏi có người chịu trách nhiệm và có quyết định đi kèm.'),
    T('Người hỏi → câu hỏi thật', `Người hỏi | Họ nói | Câu hỏi tôi viết lại
CEO | "Tăng trưởng nhanh, nhưng có đang mua tăng trưởng bằng rủi ro không?" | Dư nợ tăng nhờ đâu? Lợi nhuận sau rủi ro còn bao nhiêu?
Giám đốc Rủi ro | "PAR30 chỉ là ảnh chụp, không cho biết nợ xấu sinh ra ở đâu" | Nới duyệt có làm lứa mới xấu đi không? Nợ trượt nhóm nhanh cỡ nào?
Trưởng phòng Thu hồi | "Trả phí 3 agency mà không biết ai đáng tiền" | Chi phí trên mỗi đồng thu về của từng agency?
Marketing | "SMS mời vay lại có vẻ hiệu quả, muốn mở rộng" | SMS có thật sự tạo ra khách vay lại, hay chỉ trùng với người đằng nào cũng vay?`),

    H('Chẻ bài toán', 'framing'),
    P('Câu hỏi gốc của CEO được tách thành 4 nhánh theo MECE: không nhánh nào chồng lên nhánh nào, và gộp lại thì trả lời đủ câu hỏi. Mỗi nhánh về sau thành một trang dashboard, nên cây này cũng là mục lục của báo cáo.'),
    TREE('Logic tree: tách câu hỏi gốc', `Tăng trưởng 68%: an toàn và có lãi không?
  Tăng nhờ đâu? | trang Tăng trưởng
    Thêm khách (số hồ sơ)?
    Duyệt dễ hơn (tỷ lệ duyệt)?
    Vay nhiều hơn (khoản vay bình quân)?
  Chất lượng có xấu đi? | trang Chất lượng
    Lứa mới so với lứa cũ (vintage)
    PAR30 / NPL theo tháng
  Mất bao nhiêu khi vỡ nợ? | trang Rủi ro
    Nợ trượt nhóm nhanh cỡ nào (roll rate)
    Bán tài sản bù được bao nhiêu (LGD)
  Thu tiền có hiệu quả? | trang Thu hồi, Chiến dịch
    Chi phí / đồng thu theo agency
    SMS có tạo thêm khách vay lại?`),
    P('Từ cây này tôi viết ra giả thuyết trước khi nhìn số, để không bị dữ liệu dẫn đi. Mỗi giả thuyết gắn với một phép kiểm cụ thể:'),
    HYP([
      ['Tăng trưởng đến từ thêm khách', 'Số hồ sơ theo tháng, tỷ lệ duyệt', 'no', 'Hồ sơ đi ngang khoảng 800/tháng. Tăng đến từ duyệt rộng hơn: 63,7% → 77,4%.'],
      ['Duyệt rộng hơn làm lứa mới xấu đi', 'Vintage: % hợp đồng từng quá hạn 30+ ở tháng tuổi 6', 'open', 'Lứa 2026Q1 12,1%, ngang lứa trước. Chưa xấu đi, nhưng phải theo tới tháng tuổi 12.'],
      ['Nợ xấu hình thành sớm', 'Roll rate giữa các nhóm DPD, cure rate', 'yes', '53–65% dư nợ DPD 1-30 rơi xuống 31-60 sau một tháng; chỉ khoảng 10% quay lại trong hạn.'],
      ['Agency phí cao thì thu được nhiều hơn', 'Chi phí trên mỗi đồng thu về', 'no', 'Agency C đắt gấp 6,7 lần B trên mỗi đồng, mà không thu tốt hơn.'],
      ['SMS tạo thêm khách vay lại', 'Uplift Test − Control kèm khoảng tin cậy 95%', 'open', 'Uplift +3,1 điểm %, nhưng khoảng tin cậy −0,1 → +6,3 vẫn chứa 0.'],
    ]),

    H('Metric tree', 'metrics'),
    P('Chỉ số đích là lợi nhuận sau rủi ro. Mỗi nút con cộng, trừ hoặc nhân ra nút cha, nên khi con số đích đổi, lãnh đạo lần được tới đúng đòn bẩy đang kéo nó. Cây này được dựng thành trang cuối của dashboard.'),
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
    P('Cây chỉ có giá trị khi mỗi nút có định nghĩa chốt với người dùng. Phần lớn tranh cãi về số liệu đến từ định nghĩa, không phải từ code:'),
    T('Định nghĩa đã chốt và cái bẫy đi kèm', `Chỉ số | Định nghĩa | Bẫy nếu làm sai
Dư nợ | Gốc còn lại của hợp đồng đang hoạt động, tại tháng chốt cuối | Cộng qua các tháng ra số vô nghĩa (dư nợ là số dư)
PAR30 / NPL | Dư nợ quá hạn >30 / >90 ngày trên tổng dư nợ | Dư nợ tăng nhanh pha loãng PAR30; phải xem kèm vintage
Tỷ lệ duyệt | Duyệt / hồ sơ đã có quyết định | Đưa khách tự hủy vào mẫu số làm lệch khoảng 3 điểm %
Vintage bad % | % hợp đồng của lứa từng quá hạn 30+ tính đến tháng tuổi n | Hiện 0% cho lứa chưa đủ tuổi
Roll rate | % dư nợ ở nhóm A tháng trước chuyển sang nhóm B tháng này | Gộp hợp đồng "rời dữ liệu" vào "tất toán"
LGD | 1 − (tiền bán tài sản ròng + khách tự trả) / dư nợ lúc xóa nợ | Bỏ qua các ca mất luôn tài sản
Chi phí / đồng thu | Phí agency / tiền thu trong thời gian agency tác nghiệp | Tính cả lượt gọi sau khi khách đã trả`),

    H('Dữ liệu bẩn và cách xử lý', 'data'),
    P('25 file nguồn, 743 nghìn dòng, và rất nhiều lỗi. Tôi đặt 5 nguyên tắc trước khi viết dòng SQL đầu tiên. Quan trọng nhất là: không dòng nào biến mất im lặng. Mỗi dòng raw hoặc vào bảng sạch, hoặc vào kho cách ly kèm lý do.'),
    PR(`Raw | Mọi cột là chữ, nạp file không bao giờ hỏng
Clean | Đúng kiểu, đúng khóa; dòng lỗi vào audit kèm lý do
DW | Star schema 8 dim, 9 fact, có FOREIGN KEY
Kiểm thử | 26 test; trượt một là build dừng
Power BI | 198 measure, lưu dạng chữ (TMDL)`),
    T('Một số lỗi tìm thấy, theo khung Phát hiện → Xử lý → Vì sao không làm cách khác', `Lỗi | Phát hiện bằng | Xử lý | Nếu bỏ qua
1.292 giao dịch trùng do cổng thanh toán retry | GROUP BY TXN_ID HAVING COUNT(*) > 1 | ROW_NUMBER(), bản thừa vào cách ly | Tiền thu bị thổi phồng
23.564 giao dịch ví điện tử ghi ngày dd/mm/yyyy | Profiling định dạng TXN_TIME theo kênh | Chọn style ép kiểu theo nguồn | Đảo ngày/tháng hoặc ra NULL với ngày > 12
Hệ thống cũ đếm DPD lớn hơn đúng 1 ngày | So 3.793 cặp hợp đồng ở tháng chồng lấn | Trừ 1 khi DPD > 0 | PAR30 nhảy giả đúng tháng chuyển hệ thống
Khoản vay 10 triệu ghi tài sản 18 đồng | Lộ ra khi tính LTV (một dòng LTV = 555.555) | LTV = NULL khi tài sản < 1 triệu | LTV trung bình toàn danh mục vô nghĩa
32 khách nhóm đối chứng vẫn nhận SMS | Đối chiếu danh sách gửi với nhóm phân công | Gắn cờ, giữ nguyên nhóm | Mất tính ngẫu nhiên của thí nghiệm`),
    CODE('SQL', `/* Một câu duy nhất phân loại toàn bộ raw: mỗi bước một CTE, đọc từ trên xuống như một quy trình. */
WITH b1_typed AS (                         -- ép kiểu + chuẩn hóa định dạng
    SELECT p.*,
           CASE WHEN p.PAY_CHANNEL = 'E_WALLET'                     -- PAY-02: ví điện tử ghi dd/mm/yyyy
                THEN TRY_CONVERT(DATETIME2(0), p.TXN_TIME, 103)
                ELSE TRY_CONVERT(DATETIME2(0), p.TXN_TIME, 120) END AS txn_time_c,
           TRY_CONVERT(DECIMAL(18,2), REPLACE(REPLACE(p.AMOUNT, '.', ''), ',', '')) AS amount_c   -- PAY-03
    FROM raw.payments AS p
),
b2_ranked AS (                             -- đánh số bản sao theo mã giao dịch
    SELECT *, ROW_NUMBER() OVER (PARTITION BY TRIM(TXN_ID) ORDER BY txn_time_c) AS dup_rank
    FROM b1_typed
),
b3_classified AS (                         -- thứ tự CASE = thứ tự ưu tiên, kiểm tra rẻ đặt trước
    SELECT *,
           CASE WHEN dup_rank > 1                           THEN 'DUPLICATE'
                WHEN UPPER(TRIM(STATUS)) <> 'SUCCESS'       THEN 'FAILED'
                WHEN txn_time_c IS NULL OR amount_c IS NULL THEN 'UNPARSEABLE'
                WHEN NOT EXISTS (SELECT 1 FROM clean.loan_tape t WHERE t.loan_id = b2_ranked.loan_id_c)
                                                            THEN 'ORPHAN_LOAN'
           END AS reject_reason
    FROM b2_ranked
)
SELECT * INTO #classified FROM b3_classified;
-- reject_reason IS NULL → clean.payment; còn lại → audit.quarantine (lưu nguyên dòng dạng JSON)`,
      '11_clean_payment.sql, rút gọn', [
        'Dùng ROW_NUMBER() thay cho DISTINCT: DISTINCT cũng bỏ được bản trùng, nhưng xóa mất dấu vết. ROW_NUMBER() giữ bản thừa để đếm và đưa vào cách ly, và vẫn đúng nếu sau này hai bản trùng lệch nhau ở một cột.',
        'Chọn style ép kiểu ngày theo nguồn (103 cho ví điện tử, 120 cho còn lại) thay vì COALESCE nhiều style: COALESCE chạy được nhưng che mất nguồn gốc lỗi, và sai hẳn nếu có nguồn ghi mm/dd.',
        'Một CASE duy nhất gán đúng một lý do loại cho mỗi dòng. Nhờ vậy kiểm thử "raw = clean + cách ly" luôn cộng khớp, không dòng nào bị đếm hai lần.',
        'Bỏ dấu phân cách nghìn trước khi ép kiểu: ép trực tiếp "1,080,000" ra NULL, và giao dịch biến khỏi tổng mà không báo lỗi gì.',
      ]),
    P('Sạch chưa đủ, phải chứng minh được là đúng. Sau mỗi lần build, 26 kiểm thử chạy theo ba nhóm: bảo toàn dòng, toàn vẹn mô hình, và đối soát số với một nguồn độc lập. Một kiểm thử trượt là build dừng, số sai không tới được dashboard.'),
    CODE('SQL', `INSERT INTO audit.test_result (test_group, test_name, expected, actual, tolerance) VALUES
('A', N'raw.payments = clean.payment + cách ly',
      (SELECT COUNT(*) FROM raw.payments),
      (SELECT COUNT(*) FROM clean.payment)
    + (SELECT COUNT(*) FROM audit.quarantine WHERE source_table = 'raw.payments'), 0);

INSERT INTO audit.test_result (test_group, test_name, expected, actual, tolerance) VALUES
('B', N'Mỗi hợp đồng có tối đa 1 dòng mỗi tháng (grain)',
      0, (SELECT COUNT(*) FROM (SELECT month_date_key, loan_id FROM dw.fact_loan_month
                                GROUP BY month_date_key, loan_id HAVING COUNT(*) > 1) d), 0);
-- passed là cột tính sẵn: ABS(actual - expected) <= tolerance. Có dòng passed = 0 thì THROW.`,
      '40_tests.sql, 2 trong 26 kiểm thử', [
        'Nhóm A chứng minh pipeline không làm mất dòng nào. Nhóm B chứng minh grain đúng. Nhưng chỉ nhóm C (đối soát với loan tape, số đã kiểm bằng tay) mới chứng minh con số đúng nghĩa nghiệp vụ. Đó là nhóm quan trọng nhất.',
        'Kết quả kiểm thử được lưu vào bảng, không chỉ in ra màn hình, để lần build sau so được với lần trước.',
      ]),
    SUB('Quyết định mô hình và phương án bị loại'),
    T('', `Quyết định | Lý do | Phương án bị loại
Star schema, dim làm phẳng | Ít JOIN, công cụ BI hiểu tốt nhất | Snowflake: tiết kiệm vài KB, đổi lại thêm JOIN ở mọi truy vấn
Dòng "Không rõ" khóa -1 trong mọi dim | Fact không bao giờ có khóa NULL, tổng theo chiều luôn bằng tổng công ty | Để NULL: mỗi báo cáo tự nhớ dùng LEFT JOIN, sớm muộn có người quên
Ba loại fact cho ba loại câu hỏi | Snapshot, giao dịch và vòng đời có luật cộng khác nhau | Một bảng phẳng to: cộng nhầm số dư qua các tháng
Ngưỡng DPD nằm trong dim_dpd_bucket | Đổi định nghĩa một chỗ, mọi báo cáo theo | CASE WHEN dpd > 30 rải trong từng truy vấn
Giữ cả cặp giao dịch đảo, gắn cờ | Tổng tự triệt tiêu mà vẫn còn dấu vết kiểm toán | Xóa cặp giao dịch: mất dấu vết`),

    H('SQL: từ câu hỏi đến truy vấn', 'sql'),
    P('Mỗi câu hỏi trên cây được trả lời bằng một truy vấn trên star schema. Đây là ba truy vấn cho ba giả thuyết khó nhất.'),
    SUB('"Lứa giải ngân nào xấu hơn lứa trước?" (vintage)'),
    CODE('SQL', `DECLARE @as_of DATE = '2026-10-31';
WITH cohort AS (
    SELECT f.cohort_quarter,
           MAX(DATEDIFF(MONTH, DATEFROMPARTS(YEAR(d.full_date), DATEPART(QUARTER, d.full_date) * 3, 1), @as_of)) AS max_mob,
           COUNT(*) AS loans,
           SUM(CASE WHEN f.first_dpd30_mob <= 3  THEN 1 ELSE 0 END) AS bad3,
           SUM(CASE WHEN f.first_dpd30_mob <= 6  THEN 1 ELSE 0 END) AS bad6,
           SUM(CASE WHEN f.first_dpd30_mob <= 12 THEN 1 ELSE 0 END) AS bad12
    FROM dw.fact_loan AS f
    JOIN dw.dim_date  AS d ON d.date_key = f.disbursed_date_key
    WHERE d.full_date >= '2025-01-01' AND d.full_date < '2026-07-01'
    GROUP BY f.cohort_quarter
)
SELECT cohort_quarter, loans,
       CAST(CASE WHEN max_mob >= 3  THEN bad3  * 1.0 / loans END AS DECIMAL(6,4)) AS mob3,
       CAST(CASE WHEN max_mob >= 6  THEN bad6  * 1.0 / loans END AS DECIMAL(6,4)) AS mob6,
       CAST(CASE WHEN max_mob >= 12 THEN bad12 * 1.0 / loans END AS DECIMAL(6,4)) AS mob12
FROM cohort
ORDER BY cohort_quarter;`, '50_analysis_showcase.sql, Q2', [
        'Mẫu số là toàn bộ hợp đồng của lứa, lấy từ fact_loan, không phải chỉ hợp đồng còn sống. Lấy từ snapshot tháng thì hợp đồng đã tất toán biến mất, và tỷ lệ xấu bị thổi phồng.',
        'CASE WHEN max_mob >= n ... END không có ELSE, nên ô của lứa chưa đủ tuổi ra NULL chứ không ra 0%. Hiện 0% sẽ khiến lứa mới trông "sạch" một cách giả tạo.',
        'Chỉ lấy lứa từ 2025Q1: lứa giải ngân trước khi có snapshot bị cắt dữ liệu bên trái (left-censoring). Tôi phát hiện lỗi này khi vintage của lứa cũ hiện 0%.',
      ]),
    SUB('"Nợ đang chảy từ nhóm nào sang nhóm nào?" (roll rate)'),
    CODE('SQL', `WITH cur AS (
    SELECT f.month_date_key, d.full_date, f.loan_id, f.dpd_bucket_key, f.os
    FROM dw.fact_loan_month f JOIN dw.dim_date d ON d.date_key = f.month_date_key
    WHERE f.status_group = 'ACTIVE' AND d.full_date BETWEEN '2026-06-30' AND '2026-09-30'
),
moved AS (
    SELECT c.dpd_bucket_key AS from_key,
           CASE WHEN n.loan_id IS NULL THEN N'9. Thoát (tất toán)'
                WHEN n.status_group <> 'ACTIVE' THEN N'8. Xóa nợ'
                ELSE b.bucket_label END AS to_bucket
    FROM cur c
    LEFT JOIN dw.fact_loan_month n
           ON n.loan_id = c.loan_id
          AND n.month_date_key = CONVERT(INT, CONVERT(CHAR(8), EOMONTH(DATEADD(MONTH, 1, c.full_date)), 112))
    LEFT JOIN dw.dim_dpd_bucket b ON b.dpd_bucket_key = n.dpd_bucket_key
)
SELECT fb.bucket_label AS from_bucket, m.to_bucket, COUNT(*) AS loans,
       CAST(COUNT(*) * 1.0 / SUM(COUNT(*)) OVER (PARTITION BY fb.bucket_label) AS DECIMAL(6,4)) AS roll_rate
FROM moved m JOIN dw.dim_dpd_bucket fb ON fb.dpd_bucket_key = m.from_key
GROUP BY fb.bucket_label, m.to_bucket;`, '50_analysis_showcase.sql, Q3', [
        'Tự nối fact với chính nó ở tháng kế tiếp bằng LEFT JOIN: hợp đồng không còn ở tháng sau vẫn được giữ lại và gắn nhãn "Thoát". Dùng INNER JOIN thì chúng biến mất, và roll rate mỗi dòng không còn cộng đủ 100%.',
        'SUM(COUNT(*)) OVER (PARTITION BY ...) tính tỷ trọng trong dòng ngay trong một câu, không cần subquery thứ hai.',
        'Vintage cho biết lứa nào xấu. Roll rate trả lời câu vintage không trả lời được: ở thời điểm hiện tại, nợ đang trượt nhanh cỡ nào. Báo cáo rủi ro cần cả hai.',
      ]),
    SUB('"SMS mời vay lại có thật sự hiệu quả?" (A/B, khoảng tin cậy)'),
    CODE('SQL', `WITH g AS (
    SELECT SUM(CASE WHEN grp = 'T' THEN 1 ELSE 0 END)            AS n_t,
           SUM(CASE WHEN grp = 'C' THEN 1 ELSE 0 END)            AS n_c,
           AVG(CASE WHEN grp = 'T' THEN converted_60d * 1.0 END) AS p_t,
           AVG(CASE WHEN grp = 'C' THEN converted_60d * 1.0 END) AS p_c
    FROM dw.fact_campaign_member
)
SELECT CAST(p_t - p_c AS DECIMAL(6,4)) AS uplift,
       CAST(p_t - p_c - 1.96 * SQRT(p_t * (1 - p_t) / n_t + p_c * (1 - p_c) / n_c) AS DECIMAL(6,4)) AS ci_low,
       CAST(p_t - p_c + 1.96 * SQRT(p_t * (1 - p_t) / n_t + p_c * (1 - p_c) / n_c) AS DECIMAL(6,4)) AS ci_high
FROM g;`, '50_analysis_showcase.sql, Q5', [
        'Uplift dương chưa đủ để kết luận. Khoảng tin cậy 95% ở đây là −0,1 → +6,3 điểm %, vẫn chứa 0, nên khuyến nghị là chưa mở rộng SMS.',
        'Đo theo nhóm được phân công (intention-to-treat): 32 khách nhóm đối chứng lỡ nhận SMS vẫn ở nhóm C. Chuyển họ sang nhóm T sau khi thí nghiệm đã chạy làm mất tính ngẫu nhiên. Bản loại họ ra chỉ dùng để kiểm tra độ nhạy.',
        'AVG(CASE WHEN grp = ... THEN x END) không có ELSE: dòng của nhóm kia ra NULL và AVG bỏ qua NULL, nên một lần quét bảng tính được tỷ lệ cho cả hai nhóm.',
      ]),

    H('DAX: định nghĩa thành measure', 'dax'),
    P('198 measure, lưu dạng chữ (TMDL) để review được trên GitHub như code. Ba measure dưới đây mang đúng ba định nghĩa dễ sai nhất ở phần metric tree.'),
    CODE('DAX', `Dư nợ =
VAR _lastKey = MAX ( fact_loan_month[month_date_key] )
RETURN
    CALCULATE (
        SUM ( fact_loan_month[os] ),
        KEEPFILTERS ( fact_loan_month[status_group] = "ACTIVE" ),
        fact_loan_month[month_date_key] = _lastKey
    )`, 'Dư nợ: số dư, không cộng qua các tháng', [
        'Dư nợ là semi-additive: cộng được theo chi nhánh, nhưng không cộng qua thời gian. Khi người dùng chọn cả quý, measure lấy đúng tháng chốt cuối cùng trong ngữ cảnh, thay vì cộng 3 tháng thành con số gấp ba.',
        'KEEPFILTERS giữ lại bộ lọc trạng thái người dùng đã chọn thay vì ghi đè nó.',
      ]),
    CODE('DAX', `Vintage bad % =
VAR _n       = SELECTEDVALUE ( 'MOB Axis'[MOB] )
VAR _firstKey = CALCULATE ( MIN ( fact_loan_month[month_date_key] ), REMOVEFILTERS () )
VAR _start   = DATE ( INT ( _firstKey / 10000 ), MOD ( INT ( _firstKey / 100 ), 100 ), 1 )
VAR _asOf    = CALCULATE ( MAX ( fact_loan_month[month_date_key] ), REMOVEFILTERS () )
VAR _asOfDate = DATE ( INT ( _asOf / 10000 ), MOD ( INT ( _asOf / 100 ), 100 ), MOD ( _asOf, 100 ) )
VAR _obs     = CALCULATETABLE ( fact_loan, KEEPFILTERS ( dim_date[full_date] >= _start ) )
VAR _lastDisb = MAXX ( _obs, RELATED ( dim_date[full_date] ) )
VAR _maxMob  = DATEDIFF ( DATE ( YEAR ( _lastDisb ), QUARTER ( _lastDisb ) * 3, 1 ), _asOfDate, MONTH )
VAR _loans   = COUNTROWS ( _obs )
VAR _bad     = COUNTROWS ( FILTER ( _obs, NOT ISBLANK ( fact_loan[first_dpd30_mob] )
                                          && fact_loan[first_dpd30_mob] <= _n ) )
RETURN
    IF ( NOT ISBLANK ( _n ) && _loans > 0 && _maxMob >= _n, DIVIDE ( COALESCE ( _bad, 0 ), _loans ) )`, 'Vintage: ô chưa đủ tuổi để trống', [
        'Cùng logic với truy vấn SQL ở trên, nhưng chạy theo ngữ cảnh của ma trận: mỗi ô là một lứa × một tháng tuổi.',
        'IF không có nhánh else trả về BLANK, nên Power BI để trống ô của lứa chưa đủ tuổi thay vì vẽ 0%.',
        'Mốc "as of" lấy bằng REMOVEFILTERS (): người dùng lọc lứa nào thì ngày chốt dữ liệu vẫn là ngày chốt của cả bộ dữ liệu.',
      ]),
    CODE('DAX', `Uplift - cận dưới 95% =
VAR _pt = [Chuyển đổi 60 ngày - Test]
VAR _pc = [Chuyển đổi 60 ngày - Control]
VAR _se = SQRT ( DIVIDE ( _pt * ( 1 - _pt ), [Khách nhóm Test] )
               + DIVIDE ( _pc * ( 1 - _pc ), [Khách nhóm Control] ) )
RETURN
    IF ( NOT ISBLANK ( [Uplift (điểm %)] ), [Uplift (điểm %)] - 1.96 * _se )`, 'Khoảng tin cậy hiện ngay trên dashboard', [
        'Đưa khoảng tin cậy lên dashboard, không chỉ để trong file phân tích: người xem thấy ngay uplift dương nhưng chưa chắc chắn, và không ra quyết định chỉ dựa vào một con số.',
        'Measure tái dùng các measure khác ([Chuyển đổi 60 ngày - Test]...) thay vì viết lại công thức, để định nghĩa chỉ nằm ở một chỗ.',
      ]),

    H('Dashboard', 'dashboard'),
    P('Mỗi trang trả lời đúng một nhánh của cây, và tiêu đề trang là một câu kết luận có số, không phải tên biểu đồ. Dòng so sánh trên thẻ KPI đổi màu theo hướng tốt hay xấu của chỉ số, không theo dấu tăng giảm: PAR30 tăng thì đỏ, dư nợ tăng thì xanh.'),
    IMG(`${A}/pawnco/page2.jpg`, 'Trang Tăng trưởng của dashboard', 'Tăng trưởng: ít hồ sơ hơn nhưng duyệt nhiều hơn, 63,7% → 77,4%.'),
    IMG(`${A}/pawnco/page3.jpg`, 'Trang Chất lượng với ma trận vintage', 'Chất lượng: duyệt rộng hơn chưa làm lứa mới xấu đi.'),
    IMG(`${A}/pawnco/page4.jpg`, 'Trang Rủi ro với ma trận roll rate và LGD', 'Rủi ro: nợ xấu sinh ra ở bước 1-30 → 31-60; bán tài sản thu 86% nhưng 15% ca mất tài sản.'),
    IMG(`${A}/pawnco/page5.jpg`, 'Trang Thu hồi so sánh 3 agency', 'Thu hồi: agency C đắt gấp 6,7 lần B trên mỗi đồng thu về.'),
    IMG(`${A}/pawnco/page6.jpg`, 'Trang Chiến dịch SMS với khoảng tin cậy', 'Chiến dịch: uplift +3,1 điểm % nhưng khoảng tin cậy 95% vẫn chứa 0.'),
    IMG(`${A}/pawnco/page7.jpg`, 'Trang Cây chỉ số', 'Cây chỉ số: metric tree ở trên, dựng thành trang cuối.'),

    H('Kết luận và khuyến nghị', 'findings'),
    P('Kết quả dưới đây là phát hiện và khuyến nghị trên dữ liệu mô phỏng, chưa phải tác động đo được sau triển khai.'),
    T('Khuyến nghị, mỗi việc có người chịu trách nhiệm và chỉ số đo', `# | Hành động | Người phụ trách | Đo bằng
1 | Dồn lực đòi nợ vào 30 ngày đầu: nhắc trước hạn, gọi trong 7 ngày đầu quá hạn | Trưởng phòng Thu hồi | Roll 1-30 → 31-60 (hiện 52,8%)
2 | Chuyển agency C sang tính phí theo % tiền thu, hoặc dồn hồ sơ sang B | Trưởng phòng Thu hồi | Chi phí / đồng thu
3 | Chạy lại A/B SMS với nhóm đối chứng 50%, gộp nhiều đợt rồi mới kết luận | Marketing | Khoảng tin cậy không chứa 0
4 | Xem lại định giá xe máy và quy trình giữ tài sản | Giám đốc Rủi ro | Tỷ lệ mất tài sản, LGD`),

    H('Tự rà soát', 'review'),
    P('Trong lúc làm, tôi tìm ra và sửa ba lỗi của chính mình:'),
    L(['Vintage hiện 0% cho các lứa cũ, do lứa giải ngân trước khi có snapshot bị cắt dữ liệu. Bài học: kiểm tra độ phủ dữ liệu của từng lứa trước khi vẽ.',
      'Đo SMS sai phương pháp: lúc đầu tôi loại khách bị nhiễm khỏi kết quả chính thay vì đo theo nhóm được phân công. Bài học: chốt phương pháp đo trước khi nhìn kết quả.',
      'Hiểu sai cờ is_after_paid (lượt gọi sau khi khách đã trả, không tính phí). Bài học: hỏi ý nghĩa nghiệp vụ của mọi cờ trước khi dùng.']),
    SUB('Giới hạn còn lại'),
    L(['Lợi nhuận ở đây là lợi suất sau rủi ro, chưa trừ chi phí vốn, vận hành và dự phòng, vì dữ liệu chưa có ba khoản này.',
      'Cầu nối dư nợ 2026 còn lệch 1,9 tỷ (khoảng 2%) chưa giải thích được. Tôi để lộ phần lệch trên dashboard thay vì ép cho khớp.',
      'Warehouse nạp lại toàn bộ mỗi lần chạy (khoảng 1 phút). Dữ liệu lớn hơn nhiều lần thì cần nạp tăng dần.']),

    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/01-pawnco-lending-analytics`, 'Thư mục dự án trên GitHub', 'README đầy đủ, SQL, model Power BI dạng chữ, ảnh từng trang'),
    DOC('Nhật ký quyết định (DECISIONS.md)', `${BLOB_URL}/01-pawnco-lending-analytics/docs/DECISIONS.md`, 'Mọi lỗi dữ liệu, cách xử lý và phương án bị loại'),
    LINK(`${TREE_URL}/01-pawnco-lending-analytics/sql`, 'Toàn bộ SQL warehouse', 'Chạy build_all_in_one.sql trên SQL Server 2022: đúng là 26 dòng passed = 1'),
    DOC('Dashboard PDF, 7 trang', `${BLOB_URL}/01-pawnco-lending-analytics/dashboard/PawnCo%20Analysis.pdf`),
  ],
};

const market = {
  id: 'p_market', slug: 'market-expansion-mo-rong-thi-truong-nao', rank: 2,
  title: 'Market Expansion: năm tới đổ ngân sách vào thị trường nào?',
  summary: 'Chấm 7 thị trường theo quy mô × tăng trưởng × biên lợi nhuận rồi đi xuống sản phẩm và agent, để mỗi khuyến nghị có địa chỉ cụ thể. Kèm phần tự rà soát: ba nhận định sai của bản gốc đã được sửa.',
  cover: { type: 'image', src: `${A}/market/page1.jpg`, alt: 'Trang Performance Overview của dashboard Market Expansion' },
  category: 'strategy', industry: 'retail', projectType: 'research', authorRole: 'Data / BI Analyst, dự án cá nhân',
  tools: 'Power BI · Power Query · DAX', dataNote: 'Global Superstore 2011–2014, dữ liệu công khai',
  inside: ['Logic tree', 'Giả thuyết', 'Metric tree', 'Power Query', 'DAX', 'Dashboard', 'Tự rà soát'],
  projectStatus: 'completed', evidenceClassification: 'personal',
  skills: ['Power BI', 'Power Query', 'DAX', 'Metric tree', 'Cây vấn đề MECE', 'Data storytelling'],
  publishedAt: '2026-11-28T08:00:00Z',
  blocks: [
    H('Tóm tắt', 'brief'),
    P('CEO có ngân sách hạn chế và không muốn rải đều cho 7 thị trường. Câu trả lời: mở rộng EU và APAC (lớn, tăng nhanh, biên trên 12%); sửa EMEA trước khi đầu tư thêm; xử lý nhóm hàng Tables đang lỗ ở cả 4 thị trường lớn.'),
    M(['+47,4%', 'Tăng trưởng EMEA, nhanh nhất'], ['5,4%', 'Biên lợi nhuận EMEA, thấp nhất'], ['−8,5%', 'Biên của nhóm hàng Tables']),

    H('Đề bài', 'brief'),
    P('Dữ liệu công khai Global Superstore 2011–2014: Orders (51.290 dòng, 25.035 đơn), People (13) và Returns (1.172). Tôi đặt mình vào vai analyst của một công ty bán lẻ toàn cầu, với ba người hỏi:'),
    T('', `Người hỏi | Pain point | Câu hỏi
CEO | Không muốn rải ngân sách đều cho 7 thị trường | Thị trường nào đáng đầu tư thêm năm tới?
Giám đốc sản phẩm | Doanh thu tăng nhưng lợi nhuận không theo | Nhóm hàng nào đang ăn mòn biên?
Giám đốc bán hàng | Thưởng agent theo doanh thu | Agent nào bán nhiều mà không lãi?`),

    H('Chẻ bài toán', 'framing'),
    P('"Đầu tư vào đâu" không trả lời được bằng một chỉ số. Tôi chấm mỗi thị trường theo 3 trục (quy mô × tăng trưởng × biên), rồi đi từ thị trường xuống sản phẩm và agent, để khuyến nghị có địa chỉ cụ thể.'),
    TREE('Logic tree', `Năm tới mở rộng thị trường nào?
  Thị trường nào hấp dẫn?
    Quy mô (tỷ trọng doanh thu)
    Tăng trưởng (2014 so với 2013)
    Biên lợi nhuận
  Vì sao biên thấp?
    Nhóm hàng lỗ
    Chiết khấu
  Ai bán?
    Doanh thu và biên theo agent`),
    HYP([
      ['Thị trường tăng nhanh nhất là nơi nên đầu tư', 'Đặt tăng trưởng cạnh biên lợi nhuận', 'no', 'EMEA tăng nhanh nhất (+47,4%) nhưng biên thấp nhất (5,4%). Tăng trưởng không lãi là cái bẫy.'],
      ['Doanh thu tăng thì lợi nhuận tăng theo', 'Biên theo nhóm hàng', 'no', 'Tables lỗ ở cả 4 thị trường lớn, biên −8,5%.'],
      ['Agent doanh thu cao là agent giỏi', 'Tăng trưởng và biên theo agent', 'part', 'Một agent ở Đông Nam Á tăng +43% nhưng biên chỉ 2%. Cần thưởng theo lợi nhuận.'],
    ]),

    H('Metric tree', 'metrics'),
    TREE('Metric tree, 2011–2014', `Lợi nhuận | 1,47M
  Doanh thu | 12,64M
    Số đơn | 25.035
    × Giá trị đơn | ≈ 505
  × Biên | 11,6%`),
    P('Lợi nhuận = doanh thu × biên, và doanh thu = số đơn × giá trị đơn. Vì vậy một thị trường có thể tăng doanh thu mà lợi nhuận đi ngang: đó chính là trường hợp của EMEA.'),

    H('Chuẩn bị dữ liệu (Power Query)', 'data'),
    P('Dữ liệu là CSV nên tôi làm sạch bằng Power Query thay vì SQL: ép kiểu, bỏ cột Postal Code (gần như chỉ có ở US), Orders làm fact trong star schema, bảng ngày viết bằng DAX. Field parameter cho phép đổi chiều phân tích và chỉ số ngay trên biểu đồ.'),
    P('Khi rà lại model, tôi tìm thấy hai lỗi làm lệch số:'),
    L(['People ghi "AMEA", Orders ghi "EMEA": quan hệ không khớp, 806K doanh thu không gắn được agent.', 'Measure "Total Orders" đang là SUM(Quantity), tức là số sản phẩm, không phải số đơn.']),

    H('DAX: định nghĩa thành measure', 'dax'),
    CODE('DAX', `LY Revenue = CALCULATE ( [Total Revenue], SAMEPERIODLASTYEAR ( 'Calendar'[Date] ) )

Revenue YoY% = DIVIDE ( [Total Revenue] - [LY Revenue], [LY Revenue] )`, 'So cùng kỳ năm trước', [
        'SAMEPERIODLASTYEAR chỉ đúng khi có bảng ngày riêng, liên tục và được đánh dấu là bảng ngày. Vì vậy Calendar được viết bằng DAX thay vì dùng cột ngày trong Orders.',
        'DIVIDE thay cho phép chia "/": năm đầu không có cùng kỳ thì trả về trống thay vì lỗi chia cho 0.',
      ]),
    CODE('DAX', `Revenue YOY Display =
VAR YoYChange = [Revenue YoY%]
VAR PercentageText = FORMAT ( ABS ( YoYChange ), "0.0%" )
RETURN
    IF ( YoYChange > 0, UNICHAR ( 9650 ) & " " & PercentageText,        // ▲
        IF ( YoYChange < 0, UNICHAR ( 9660 ) & " " & PercentageText,    // ▼
            "-" ) )`, 'Dòng so sánh trên thẻ KPI', [
        'Thẻ KPI hiện mũi tên kèm phần trăm, để người xem đọc được chiều thay đổi mà không phụ thuộc vào màu (người mù màu vẫn đọc được).',
      ]),
    CODE('DAX', `Return Rate = DIVIDE ( COUNTROWS ( 'Returns' ), COUNTROWS ( 'Orders' ) )`, 'Bản gốc: tôi đánh giá là sai khi tự rà soát', [
        'Orders có một dòng cho mỗi sản phẩm trong đơn, còn Returns có một dòng cho mỗi đơn bị trả. Chia hai thứ khác grain cho nhau ra 2,3%. Tính đúng theo đơn (số đơn bị trả / số đơn) là 4,7%, gấp đôi.',
        'Đây là lý do tôi luôn hỏi "một dòng của bảng này là gì" trước khi viết measure.',
      ]),

    H('Dashboard', 'dashboard'),
    P('5 trang theo hình kim tự tháp: Tổng quan → Thị trường → Sản phẩm → Agent → Kết luận. Một tông xanh lá cho dữ liệu; đỏ chỉ dùng cho trả hàng và chỉ số giảm.'),
    IMG(`${A}/market/page2.jpg`, 'Trang so sánh các thị trường', 'Thị trường: chấm theo quy mô, tăng trưởng và biên.'),
    IMG(`${A}/market/page3.jpg`, 'Trang phân tích sản phẩm', 'Sản phẩm: Tables lỗ ở cả 4 thị trường lớn.'),
    IMG(`${A}/market/page5.jpg`, 'Trang kết luận và khuyến nghị', 'Kết luận: khuyến nghị theo từng thị trường.'),

    H('Kết luận và khuyến nghị', 'findings'),
    T('Định vị từng thị trường, 2014 so với 2013', `Thị trường | Tỷ trọng | Tăng trưởng | Biên | Định vị
APAC | 28,4% | +24,1% | 12,2% | Mở rộng
EU | 23,2% | +36,8% | 12,7% | Mở rộng
US | 18,2% | +20,6% | 12,5% | Duy trì
LATAM | 17,1% | +16,2% | 10,2% | Theo dõi
EMEA | 6,4% | +47,4% | 5,4% | Sửa trước khi mở rộng
Africa | 6,2% | +23,6% | 11,3% | Duy trì
Canada | 0,5% | +20,9% | 26,6% | Quá nhỏ`),
    L(['Dồn ngân sách mở rộng vào EU và APAC.', 'EMEA: rà chiết khấu và cơ cấu nhóm hàng; mục tiêu biên về 11–12%.', 'Tables: chỉnh giá và phí vận chuyển, hoặc thu hẹp ở thị trường lỗ nặng.', 'Thưởng agent theo lợi nhuận, không chỉ doanh thu.', 'Gán người phụ trách EMEA (806K doanh thu chưa có agent).'], true),

    H('Tự rà soát', 'review'),
    P('Bản dashboard gốc có ba nhận định sai trên trang Insight. Khi rà lại, tôi sửa và giữ cả bản gốc lẫn bản sửa để thấy rõ chỗ sai.'),
    T('', `Bản gốc nói | Kiểm lại thì
"APAC và LATAM tăng mạnh nhất" | EMEA (+47%) và EU (+37%) dẫn đầu; LATAM thấp nhất
"Phones + Copiers > 50% doanh thu" | Thực tế 25,4%
"Phones biên cao hơn Copiers" | Ngược lại: 12,7% < 17,1%`),

    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/02-market-expansion-decision`, 'Thư mục dự án trên GitHub', 'README, file Power BI, Power Query và DAX'),
    DOC('Toàn bộ DAX (dax-measures.md)', `${BLOB_URL}/02-market-expansion-decision/model/dax-measures.md`),
    DOC('Dashboard PDF, 5 trang', `${BLOB_URL}/02-market-expansion-decision/dashboard/Market%20Expansion%20Decision%20Dashboard.pdf`),
  ],
};

const game = {
  id: 'p_game', slug: 'game-analysis-doanh-thu-nam-trong-tay-vai-nguoi', rank: 3,
  title: 'Game Analysis: người chơi đông, nhưng doanh thu nằm trong tay vài người',
  summary: 'Doanh thu 81M từ 3.346 người chơi có bền không? Phễu active → payer → doanh thu và retention theo tuổi người chơi cho thấy 8 người tạo 75% doanh thu và người mới gần như không ở lại.',
  cover: { type: 'image', src: `${A}/game/page1.jpg`, alt: 'Trang Overview của dashboard Game Analysis' },
  category: 'data', industry: 'gaming', projectType: 'analysis', authorRole: 'Data Analyst (freelance)',
  tools: 'Power BI · Power Query · DAX', dataNote: '15.840 lượt đăng nhập, 802 giao dịch · dữ liệu mẫu mô phỏng',
  inside: ['Giả thuyết', 'Metric tree', 'Power Query', 'DAX', 'Dashboard', 'Tự rà soát'],
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['Power BI', 'Power Query', 'DAX', 'Cohort & retention', 'Phân tích phễu', 'Data storytelling'],
  publishedAt: '2026-11-28T07:00:00Z',
  blocks: [
    H('Tóm tắt', 'brief'),
    P('Head of Product / LiveOps hỏi: nên kéo người mới hay giữ người cũ? Câu trả lời là doanh thu chưa bền: chỉ 2,2% người chơi trả tiền, 8 người tạo 75% doanh thu, và khoảng 89% doanh thu đến từ người chơi đã vào game hơn 30 ngày.'),
    M(['2,2%', 'Người chơi trả tiền (75 payer)'], ['75%', 'Doanh thu từ 8 payer'], ['12,6%', 'Retention ngày 7 của người mới']),

    H('Đề bài', 'brief'),
    P('Dự án freelance cho một công ty game (không nêu tên), tháng 06/2023. Dữ liệu trong portfolio là dữ liệu mẫu mô phỏng lại công việc: một sheet đăng nhập và một sheet giao dịch, chỉ trong một tháng.'),
    L(['Doanh thu đến từ ai?', 'Người mới có ở lại không?', 'Nút thắt nằm ở traffic hay ở chuyển đổi?', 'Kênh thanh toán nào quan trọng?']),

    H('Chẻ bài toán', 'framing'),
    P('Chỉ có một tháng dữ liệu, nên tôi không dựng cohort theo tháng mà nhìn theo tuần và theo tuổi người chơi lúc trả tiền (D0, D1-7, D8-30, D31+). Rồi đặt giả thuyết trước khi nhìn số:'),
    HYP([
      ['Doanh thu đến từ người chơi mới', '% doanh thu theo tuổi người chơi lúc trả tiền', 'no', 'Khoảng 89% doanh thu đến từ người chơi trên 30 ngày. Người dưới 7 ngày chỉ đóng góp 2,5%.'],
      ['Doanh thu trải đều trên nhiều payer', 'Phân phối doanh thu theo payer', 'no', '8 payer tạo 75% doanh thu; 20% payer tạo 89%. Payer trung vị chi 100K trong khi ARPPU là 1,08M.'],
      ['Nút thắt là traffic', 'Phễu active → payer theo tuần', 'no', 'Người chơi tăng nhưng payer không tăng theo; CVR 1,9–2,6%. Nút thắt là chuyển đổi.'],
      ['Người chơi giảm ở tuần 5', 'So bằng bình quân mỗi ngày', 'no', 'Ảo giác: tuần 5 chỉ có 2 ngày dữ liệu.'],
    ]),

    H('Metric tree', 'metrics'),
    TREE('Metric tree, 06/2023', `Doanh thu | 81,06M
  Người chơi active | 3.346
    Người mới | 2.092
      Retention D1 | 30,8%
      Retention D7 | 12,6%
  × Payer CVR | 2,2%
  × ARPPU | 1,08M`),
    P('Cây cho thấy doanh thu có ba đòn bẩy: thêm người chơi, tăng tỷ lệ trả tiền, hoặc tăng chi tiêu mỗi payer. Với retention D7 chỉ 12,6%, kéo thêm người mới gần như không vào được doanh thu.'),

    H('Chuẩn bị dữ liệu (Power Query)', 'data'),
    P('Xóa trùng đăng nhập theo (ngày, người chơi), gắn cờ giao dịch hợp lệ (đủ mã, số tiền > 0, có ngày), và tính tuổi người chơi tại thời điểm trả tiền. Hai fact (đăng nhập, giao dịch) nối một bảng ngày chung.'),
    CODE('Power Query (M)', `#"Added Days Since First Login To Txn" =
    Table.AddColumn(#"Added Cohort Month", "days_since_first_login_to_txn",
        each Duration.Days(Date.From([created_date]) - Date.From([first_login_date])), Int64.Type),

#"Added Payer Age Bucket" =
    Table.AddColumn(#"Added Days Since First Login To Txn", "payer_age_bucket",
        each
            if [days_since_first_login_to_txn] = null then null
            else if [days_since_first_login_to_txn] < 0 then "Invalid"
            else if [days_since_first_login_to_txn] = 0 then "D0"
            ...`, 'fact_transaction.m, rút gọn', [
        'Tính tuổi người chơi ngay ở Power Query, một lần cho mỗi giao dịch, thay vì bắt DAX tính lại ở mỗi lần vẽ biểu đồ.',
        'Giao dịch trước ngày đăng nhập đầu tiên được gắn nhãn "Invalid" thay vì bị xóa: lỗi vẫn nhìn thấy được và đếm được.',
      ]),

    H('DAX: định nghĩa thành measure', 'dax'),
    CODE('DAX', `Unique Payers =
CALCULATE (
    DISTINCTCOUNT ( Fact_Transaction[user_id] ),
    Fact_Transaction[is_valid_transaction] = 1
)

Payer CVR = DIVIDE ( [Unique Payers], [All Active User] )`, 'Tỷ lệ người chơi trả tiền', [
        'Đếm DISTINCTCOUNT người chơi chứ không đếm giao dịch: một cá voi nạp 20 lần vẫn là 1 payer. Đếm giao dịch sẽ thổi phồng CVR.',
        'Chỉ tính giao dịch hợp lệ. Cờ is_valid_transaction được tính sẵn ở Power Query, nên mọi measure dùng chung một định nghĩa.',
      ]),
    CODE('DAX', `Revenue D0-D7 = CALCULATE ( [Rev], Fact_Transaction[payer_age_bucket] IN { "D0", "D1-D7" } )
Revenue D31+  = CALCULATE ( [Rev], Fact_Transaction[payer_age_bucket] IN { "D31-D90", "D90+" } )
% Revenue D0-D7 = DIVIDE ( [Revenue D0-D7], [Rev] )

D1 Retention Rate = DIVIDE ( [D1 Retained Users], [New Users] )`, 'Doanh thu theo tuổi người chơi và retention', [
        'Tái dùng measure gốc [Rev] rồi chỉ đổi bộ lọc bằng CALCULATE: định nghĩa doanh thu chỉ nằm ở một chỗ.',
        'Retention chia cho số người mới, không chia cho số người active. Chia cho active sẽ trộn người cũ vào mẫu số và làm retention trông tốt hơn thực tế.',
      ]),

    H('Dashboard', 'dashboard'),
    P('Số bình quân đang che sự thật, nên tôi trình bày theo phân phối và theo nhóm, không theo trung bình. Màu theo nguyên tắc "xám hết, chỉ tô cái cần nhìn".'),
    IMG(`${A}/game/page3.jpg`, 'Trang Monetization', 'Monetization: phân phối doanh thu theo payer.'),
    IMG(`${A}/game/page4.jpg`, 'Trang Revenue & Risk', 'Revenue & Risk: mức phụ thuộc vào vài payer lớn.'),

    H('Kết luận và khuyến nghị', 'findings'),
    L(['Retention D1 30,8%, D7 12,6%, D14 8,3%. Tuần 2 có nhiều người mới nhất (730) nhưng D7 chỉ 5%.', 'Ví điện tử chiếm 47% doanh thu; chuyển khoản chỉ 7 người nhưng 27%: đây là kênh của nhóm cá voi.']),
    T('Khuyến nghị', `Hành động | Vì sao
VIP cho khoảng 20 người chi nhiều nhất | Mất một người là mất 5–24% doanh thu
Gói nạp đầu giá thấp trong 7 ngày đầu | Người mới gần như chưa trả tiền
Quà đăng nhập, nhiệm vụ tuần đầu | Nâng D1, D7
Kênh thanh toán dự phòng | Ví điện tử và chuyển khoản gánh phần lớn doanh thu`),

    H('Tự rà soát', 'review'),
    L(['"Người chơi giảm ở tuần 5" là ảo giác vì tuần 5 chỉ có 2 ngày. Phải so bằng bình quân mỗi ngày.', 'Bản gốc bỏ sót ý chính: gần 90% doanh thu đến từ người chơi trên 30 ngày.', '2 mã giao dịch bị trùng làm doanh thu thừa 166.667 đ (0,2%). Cần xóa trùng theo transaction_id.']),

    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/03-game-analysis`, 'Thư mục dự án trên GitHub', 'README, file Power BI, Power Query và DAX'),
    DOC('Toàn bộ DAX (dax-measures.md)', `${BLOB_URL}/03-game-analysis/model/dax-measures.md`),
    DOC('Dashboard PDF, 5 trang', `${BLOB_URL}/03-game-analysis/dashboard/Dashboard%20Game%20Analysis.pdf`),
  ],
};

const outbound = {
  id: 'p_outbound', slug: 'outbound-telesales-lead-roi-o-khau-nao', rank: 4,
  title: 'Outbound Telesales: lead rơi ở khâu nào trong phễu gọi điện?',
  summary: 'Gọi nhiều hơn nhưng khách kích hoạt thẻ không tăng. Chốt định nghĩa cửa sổ ghi nhận trước, gắn mọi chỉ số vào đúng một bước phễu, và tìm ra chỗ mất nhiều nhất: chỉ 23% khách nhấc máy đi tới trao đổi tích cực.',
  cover: { type: 'image', src: `${A}/outbound/page1.jpg`, alt: 'Trang Overview của dashboard Outbound Telesales' },
  category: 'operations', industry: 'banking', projectType: 'dashboard', authorRole: 'BI Analyst',
  tools: 'Excel · Power BI Service · DAX', dataNote: 'Số liệu đã thay bằng số giả',
  inside: ['Giả thuyết', 'Metric tree', 'Định nghĩa chỉ số', 'Dashboard', 'Tự rà soát'],
  projectStatus: 'completed', evidenceClassification: 'real-anonymized',
  skills: ['Power BI', 'DAX', 'Phân tích phễu', 'Metric tree', 'Data storytelling'],
  publishedAt: '2026-11-28T06:00:00Z',
  blocks: [
    H('Tóm tắt', 'brief'),
    P('Trưởng phòng telesales hỏi: lead rơi ở đâu, agent nào cần kèm? Khách nhấc máy không phải vấn đề (65,9%). Chỗ mất nhiều nhất là từ nhấc máy đến trao đổi tích cực (22,9%). Tỷ lệ kích hoạt giữa các agent chênh 4 lần.'),
    M(['65,9%', 'Lead khai thác nhấc máy'], ['22,9%', 'Người nhấc máy đi tới trao đổi tích cực'], ['0,87–3,68%', 'Tỷ lệ kích hoạt giữa các agent']),

    H('Đề bài', 'brief'),
    P('Báo cáo cho một bộ phận telesales thẻ tín dụng. Pipeline: Excel → Power BI dataset trên Power BI Service → report live connection. Report nối trực tiếp với dataset nội bộ, nên portfolio không có file .pbix và không công bố code.'),
    T('', `Người dùng | Pain point
Trưởng phòng | Báo cáo Excel làm tay, mỗi team tính một kiểu
Team lead | Không biết agent nào cần kèm
Quản lý chiến dịch | Không biết nguồn lead nào đáng tiền`),

    H('Chẻ bài toán', 'framing'),
    P('"Gọi nhiều mà không ra kết quả" có thể vỡ ở bất kỳ bước nào của phễu. Tôi viết các giả thuyết theo từng bước, rồi kiểm từng cái:'),
    HYP([
      ['Khách không nhấc máy', '% nhấc máy trên lead khai thác', 'no', '65,9% nhấc máy. Mọi agent đều 50–66%, nên bước này không phân biệt được agent giỏi và yếu.'],
      ['Hội thoại không chuyển thành quan tâm', '% trao đổi tích cực trên người nhấc máy', 'yes', 'Chỉ 22,9%. Đây là chỗ mất nhiều nhất trong phễu.'],
      ['Chênh lệch nằm ở agent', '% kích hoạt theo từng agent', 'yes', 'Chênh 4 lần, từ 0,87% đến 3,68%.'],
      ['Danh sách lead kém', '% nhấc máy theo nhánh và theo tháng', 'part', 'Đúng với nhánh Service: nhấc máy từ 54% còn 36%, dưới ngưỡng 50%.'],
    ]),

    H('Metric tree', 'metrics'),
    P('Việc đầu tiên là chốt định nghĩa với trưởng phòng. Cửa sổ ghi nhận được ghi rõ trên trang Rules: mở thẻ trong 0–90 ngày; kích hoạt, chi tiêu, thấu chi trong 0–60 ngày sau cuộc gọi. Nhờ vậy agent không được tính công cho khách tự kích hoạt.'),
    PR(`Lead khai thác | 77.586
Nhấc máy | 51.151 · 65,9% lead
Trao đổi tích cực | 11.729 · 22,9% người nhấc máy
Kích hoạt | 1.308 · 11,2% trao đổi tích cực`),
    P('Mỗi bước dùng bước liền trước làm mẫu số, nên nhìn vào là biết lead rơi ở khâu nào. Các chỉ số trên dashboard được gắn vào đúng một mẫu số:'),
    T('Mẫu số của từng chỉ số', `Chỉ số trên dashboard | Mẫu số
% Pickup, % Call Active, % Actived KT | Lead khai thác
% Actived PG | Lead phân giao
Actived in CA | Khách trao đổi tích cực`),

    H('Dashboard', 'dashboard'),
    P('6 trang: Overview → Lead Sources → Telesales → Service → Sale Tool (từng agent) → Rules. Navy cho khung, cam cho dữ liệu; xanh và đỏ chỉ dùng cho chiều thay đổi so với tháng trước. Ngưỡng ghi thẳng vào tiêu đề, ví dụ "% Pickup (min 50%)".'),
    IMG(`${A}/outbound/page3.jpg`, 'Trang Telesales', 'Telesales: phễu theo tháng.'),
    IMG(`${A}/outbound/page5.jpg`, 'Trang Sale Tool theo từng agent', 'Sale Tool: so sánh từng agent để biết ai cần kèm.'),

    H('Kết luận và khuyến nghị', 'findings'),
    L(['Nguồn lead co lại: lead phân giao giảm từ 58K (12/2025) xuống 28K (02/2026); gần như không bỏ sót lead (gap 1,8–3,1%).']),
    L(['Chuẩn hóa kịch bản 30 giây đầu theo agent giỏi nhất.', 'Chấm KPI agent bằng % kích hoạt trên lead khai thác, không bằng số cuộc gọi.', 'Làm sạch danh sách lead nhánh Service trước khi phân giao tiếp.', 'Bổ sung nguồn lead mới.'], true),

    H('Tự rà soát', 'review'),
    L(['Một số trục tháng sắp theo giá trị, không theo thời gian; cần sắp theo cột năm-tháng dạng số.', 'Tháng 03/2026 chỉ có dữ liệu tới ngày 10, nên cột tháng 3 thấp không phải là sụt giảm.', 'Biểu đồ Overview có 7 series trên 2 trục, quá dày; nên tách phễu và xu hướng.']),

    H('Bằng chứng', 'evidence'),
    LINK(`${TREE_URL}/04-outbound-telesales`, 'Thư mục dự án trên GitHub', 'README và ảnh từng trang'),
    DOC('Dashboard PDF, 6 trang', `${BLOB_URL}/04-outbound-telesales/dashboard/OB_Sale%20Dashboard_2026.pdf`),
  ],
};

export const ownerProjects = [pawnco, market, game, outbound].map(p => ({ ...p, authorId: owner.id }));
