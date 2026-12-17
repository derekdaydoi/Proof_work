# Proofwork

**Show your work. Not just your title.**

Xem trực tiếp: https://derekdaydoi.github.io/Proof_work/

Proofwork là portfolio dạng case study của Nguyễn Thái Hoàng (Data / BI Analyst). Mỗi dự án đi theo một khung cố định: đề bài, bối cảnh, phần việc của tôi, cách phân tích, quyết định và đánh đổi, kết quả, giới hạn, bài học, bằng chứng. Mục đích là để người tuyển dụng thấy được cách tôi nghĩ và xử lý bài toán, cả về kỹ thuật lẫn kinh doanh.

Ứng dụng có dạng một nền tảng kiểu Behance: Khám phá, Chuyên gia, hồ sơ, lưu và bộ sưu tập, và trình soạn case study 4 bước. Mọi thứ chạy trên trang tĩnh, không cần máy chủ.

## Nội dung

| Dự án | Câu hỏi | Nguồn |
|---|---|---|
| PawnCo | Danh mục cầm đồ tăng 68%, có an toàn và có lãi không? | [Portfolio-BI-products/PawnCo](https://github.com/derekdaydoi/Portfolio-BI-products) |
| Market Expansion | Năm tới đổ ngân sách vào thị trường nào? | như trên |
| Game Analysis | Người chơi đông, nhưng doanh thu nằm trong tay ai? | như trên |
| Outbound Telesales | Lead rơi ở khâu nào trong phễu gọi điện? | như trên |

Dữ liệu trong các dự án là dữ liệu mô phỏng hoặc đã ẩn danh. Ứng dụng ghi rõ nguồn gốc của từng con số (thực tế, mô phỏng, ước tính, đề xuất).

Ngoài 4 dự án thật còn có 13 dự án và 7 người dùng **minh họa** (hư cấu), gắn nhãn "Minh họa" ở mọi nơi. Chúng chỉ để thể hiện cách nền tảng hoạt động và có thể ẩn trong Cài đặt.

## Demo Mode

- Không có tài khoản, mật khẩu hay máy chủ. Hồ sơ "của bạn" là hồ sơ cục bộ.
- Dự án bạn tạo và đăng chỉ nằm trong `localStorage` của trình duyệt đó. Người khác không thấy.
- Xuất/nhập JSON trong Cài đặt để sao lưu hoặc chuyển máy.
- Không có huy hiệu "đã xác minh", vì chưa có cơ chế xác minh.

## Chạy trên máy

Không cần build. Phục vụ thư mục bằng bất kỳ máy chủ tĩnh nào (ES modules không chạy được qua `file://`):

```
python -m http.server 5190
```

Rồi mở http://localhost:5190/.

## Cấu trúc

```
index.html, 404.html, .nojekyll
css/        tokens, base, components, layouts, responsive
js/
  app.js          khung ứng dụng, điều hướng, đăng ký route
  router.js       hash router (#/explore, #/projects/:slug, ...)
  store.js        localStorage có phiên bản, rollback khi đầy bộ nhớ
  repositories/   projects, people, interactions (lớp sẽ thay bằng Supabase)
  views/          explore, project, professionals, profile, saved, portfolio, composer, settings
  components/     ui (dialog, menu, toast), cards, blocks, covers, icons
  seed/           owner.js (4 dự án thật), demo.js (nội dung minh họa)
  utils/          dom (tạo DOM an toàn), validate, format, blocktext
assets/projects/  ảnh dashboard của 4 dự án
docs/             PRODUCT_SPEC, DESIGN_SYSTEM, DATA_MODEL, DEPLOYMENT
```

## Tài liệu

- [docs/PRODUCT_SPEC.md](docs/PRODUCT_SPEC.md): người dùng, luồng, phạm vi, giới hạn
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md): token PEDS, thành phần, quy tắc
- [docs/DATA_MODEL.md](docs/DATA_MODEL.md): lược đồ dữ liệu, kiểm tra hợp lệ
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): GitHub Pages và đường chuyển sang Supabase

---

## English summary

Proofwork is a static case-study portfolio app in the style of Behance, built in vanilla HTML/CSS/ES modules with no build step. It holds four real projects from the Portfolio-BI-products repository (data is simulated or anonymised and labelled as such) plus clearly labelled fictional demo content. Visitors can browse, filter, save, build collections and write their own case studies; everything they create stays in their own browser's localStorage. There are no accounts, no passwords and no verification badges. See `docs/` for the spec, design system, data model and deployment notes.
