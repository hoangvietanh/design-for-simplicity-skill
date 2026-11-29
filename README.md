# design-for-simplicity skill

Skill áp dụng 5 nguyên tắc giản đơn (lấy cảm hứng từ John Maeda) khi viết code, thiết kế UI và review.

## Cấu trúc
```
design-for-simplicity/           # thư mục skill sau khi clone
  SKILL.md                      # nguyên tắc + quy trình áp dụng + self-check
  references/review-checklist.md # checklist review, chấm điểm 0-10
  references/examples.md         # ví dụ trước/sau cho từng nguyên tắc
```

## Cài đặt

Clone repo vào thư mục skills, **đặt tên thư mục là `design-for-simplicity`** (trùng với `name:` trong `SKILL.md`, không phải tên repo).

**Claude Code** - dùng cho mọi dự án:
```bash
git clone https://github.com/hoangvietanh/design-for-simplicity-skill ~/.claude/skills/design-for-simplicity
```
Hoặc theo dự án (commit cùng repo của bạn):
```bash
git clone https://github.com/hoangvietanh/design-for-simplicity-skill .claude/skills/design-for-simplicity
```

**Antigravity** - toàn cục:
```bash
git clone https://github.com/hoangvietanh/design-for-simplicity-skill ~/.gemini/antigravity/skills/design-for-simplicity
```
Hoặc theo workspace: `.agent/skills/design-for-simplicity`

Windows PowerShell: thay `~` bằng `$HOME` (ví dụ `$HOME\.claude\skills\design-for-simplicity`).

**Cập nhật:** `git -C ~/.claude/skills/design-for-simplicity pull`

## Cách dùng
- Skill tự kích hoạt khi agent code/thiết kế UI, hoặc khi yêu cầu "simplify", "review", "làm gọn".
- Gọi trực tiếp: "Use the design-for-simplicity skill to review src/features/report".
- Muốn luôn áp dụng: thêm một dòng vào CLAUDE.md / rules của Antigravity:
  `Always follow the design-for-simplicity skill when writing or reviewing code.`

## License
[MIT](LICENSE)
