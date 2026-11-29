# design-for-simplicity-skill

Skill áp dụng 5 nguyên tắc giản đơn (lấy cảm hứng từ John Maeda) khi viết code, thiết kế UI và review.

## Cấu trúc
```
design-for-simplicity-skill/
  SKILL.md                       # nguyên tắc + quy trình áp dụng + self-check
  references/review-checklist.md # checklist review, chấm điểm 0-10
  references/examples.md         # ví dụ trước/sau cho từng nguyên tắc
```

## Cài đặt

**1. Kiểm tra đã có git chưa.** Chạy `git --version`. Thấy dòng kiểu `git version 2.47.0` là đã có, sang bước 3.

**2. Chưa có thì cài git:**

| Máy | Lệnh |
|---|---|
| Windows 10/11 | `winget install --id Git.Git -e --source winget` |
| macOS | `xcode-select --install` (bấm Install trong hộp thoại hiện ra) |
| Ubuntu/Debian | `sudo apt install git` (Fedora: `sudo dnf install git`) |

Cài xong, đóng terminal và mở lại. Không cài được bằng lệnh thì tải bộ cài ở [git-scm.com](https://git-scm.com/downloads).

**3. Cài skill.** `git clone` tự tạo thư mục nếu chưa có.

Claude Code (macOS/Linux):
```bash
git clone https://github.com/hoangvietanh/design-for-simplicity-skill ~/.claude/skills/design-for-simplicity-skill
```
Claude Code (Windows PowerShell):
```powershell
git clone https://github.com/hoangvietanh/design-for-simplicity-skill $HOME\.claude\skills\design-for-simplicity-skill
```
Antigravity: thay `.claude/skills` bằng `.gemini/antigravity/skills`.

Chỉ dùng trong một dự án: clone vào `.claude/skills/` (Claude Code) hoặc `.agent/skills/` (Antigravity) của dự án đó.

**Cập nhật:** `git -C ~/.claude/skills/design-for-simplicity-skill pull`

## Cách dùng
- Skill tự kích hoạt khi agent code/thiết kế UI, hoặc khi yêu cầu "simplify", "review", "làm gọn".
- Gọi trực tiếp: `/design-for-simplicity-skill` hoặc "Use the design-for-simplicity-skill to review src/features/report".
- Muốn luôn áp dụng: thêm một dòng vào CLAUDE.md / rules của Antigravity:
  `Always follow the design-for-simplicity-skill when writing or reviewing code.`

## License
[MIT](LICENSE)
