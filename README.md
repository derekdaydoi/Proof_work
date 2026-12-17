# Proof_work

Portfolio của **Nguyễn Thái Hoàng**, Data / BI Analyst.

Xem trực tiếp: https://derekdaydoi.github.io/Proof_work/

Mỗi dự án là một case study đọc theo cùng một mạch, để người tuyển dụng thấy cách tôi xử lý bài toán chứ không chỉ kết quả:

1. **Đề bài**: ai hỏi, họ cần ra quyết định gì.
2. **Chẻ bài toán**: logic tree theo MECE, và giả thuyết viết ra trước khi nhìn số, mỗi giả thuyết có phép kiểm và kết luận (Đúng, Sai, Chưa kết luận).
3. **Metric tree**: chỉ số đích, các đòn bẩy, định nghĩa đã chốt và cái bẫy đi kèm.
4. **Dữ liệu**: lỗi tìm thấy, cách xử lý, vì sao không làm cách khác.
5. **SQL** và **DAX**: trích nguyên văn từ repo (chỉ rút gọn), kèm phần "Vì sao viết thế này".
6. **Dashboard**, **Kết luận và khuyến nghị**, **Tự rà soát**, **Bằng chứng**.

| Case study | Câu hỏi | Có gì bên trong |
|---|---|---|
| PawnCo | Danh mục cầm đồ tăng 68%, có an toàn và có lãi không? | Logic tree, giả thuyết, metric tree, làm sạch dữ liệu, SQL, 26 kiểm thử, DAX |
| Market Expansion | Năm tới đổ ngân sách vào thị trường nào? | Logic tree, giả thuyết, metric tree, Power Query, DAX, tự rà soát |
| Game Analysis | Người chơi đông, nhưng doanh thu nằm trong tay ai? | Giả thuyết, metric tree, Power Query, DAX |
| Outbound Telesales | Lead rơi ở khâu nào trong phễu gọi điện? | Giả thuyết, phễu, định nghĩa và mẫu số |

Mã nguồn đầy đủ của các dự án: [Portfolio-BI-products](https://github.com/derekdaydoi/Portfolio-BI-products).

Dữ liệu trong các dự án là dữ liệu mô phỏng lại công việc thật, dữ liệu công khai, hoặc đã thay bằng số giả. Mỗi dự án ghi rõ là loại nào. Kết quả là phát hiện trên dữ liệu đó, không phải tác động đo được sau triển khai.

## Chạy trên máy

Không cần build. Phục vụ thư mục bằng một máy chủ tĩnh (ES modules không chạy qua `file://`):

```
python -m http.server 5190
```

Rồi mở http://localhost:5190/.

## Cấu trúc

```
index.html, 404.html, .nojekyll
css/        tokens (PEDS), base, components, layouts, responsive, portfolio
js/
  app.js          khung trang, điều hướng, route
  router.js       hash router: #/, #/approach, #/projects/:slug
  data.js         dữ liệu chỉ đọc của portfolio
  views/          home, approach, project
  components/     blocks (khối nội dung), highlight (tô màu SQL/DAX/M), cards, ui, icons
  seed/           owner.js (hồ sơ và 4 case study), blocks.js (hàm dựng khối)
  utils/          dom (tạo DOM an toàn), motion (hiệu ứng), format, blocktext
assets/projects/  ảnh dashboard
docs/             DESIGN_SYSTEM, DEPLOYMENT
```

Giao diện theo hệ PEDS (như Targit): font Inter 400/500/600, nền trắng, chữ đen, màu trạng thái chỉ dùng khi mang nghĩa. Hiệu ứng (hiện dần khi cuộn, đếm số, chuyển trang) tắt hoàn toàn khi người dùng bật giảm chuyển động.

---

## English summary

A static personal portfolio (vanilla HTML/CSS/ES modules, no build step) presenting four data/BI case studies. Each one follows the same path: the question, a MECE logic tree with hypotheses and verdicts, a metric tree with agreed definitions, data issues and fixes, SQL and DAX quoted from the source repository with notes on why they are written that way, the dashboard, recommendations, a self-review and evidence links. Data is simulated, public or replaced with fake numbers, and each project says which.
