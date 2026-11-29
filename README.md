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

Clone repo vào thư mục skills. Tên thư mục mặc định khi clone (`design-for-simplicity-skill`) đã trùng với `name:` trong `SKILL.md`, không cần đổi tên.

**Claude Code** - dùng cho mọi dự án:
```bash
cd ~/.claude/skills && git clone https://github.com/hoangvietanh/design-for-simplicity-skill
```
Hoặc theo dự án (commit cùng repo của bạn): clone vào `.claude/skills/` của dự án.

**Antigravity** - toàn cục:
```bash
cd ~/.gemini/antigravity/skills && git clone https://github.com/hoangvietanh/design-for-simplicity-skill
```
Hoặc theo workspace: clone vào `.agent/skills/` của dự án.

Windows PowerShell: thay `~` bằng `$HOME` và `&&` bằng `;` (ví dụ `cd $HOME\.claude\skills; git clone ...`).

**Cập nhật:** `git -C ~/.claude/skills/design-for-simplicity-skill pull`

## Cách dùng
- Skill tự kích hoạt khi agent code/thiết kế UI, hoặc khi yêu cầu "simplify", "review", "làm gọn".
- Gọi trực tiếp: `/design-for-simplicity-skill` hoặc "Use the design-for-simplicity-skill to review src/features/report".
- Muốn luôn áp dụng: thêm một dòng vào CLAUDE.md / rules của Antigravity:
  `Always follow the design-for-simplicity-skill when writing or reviewing code.`

## License
[MIT](LICENSE)
