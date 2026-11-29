# design-for-simplicity skill

Skill áp dụng 5 nguyên tắc giản đơn (lấy cảm hứng từ John Maeda) khi viết code, thiết kế UI và review.

## Cấu trúc
```
design-for-simplicity/
  SKILL.md                      # nguyên tắc + quy trình áp dụng + self-check
  references/review-checklist.md # checklist review, chấm điểm 0-10
  references/examples.md         # ví dụ trước/sau cho từng nguyên tắc
```

## Cài đặt

**Claude Code** - theo dự án (commit vào repo):
```
<repo>/.claude/skills/design-for-simplicity/
```
Hoặc dùng cho mọi dự án: `~/.claude/skills/design-for-simplicity/`

**Antigravity** - theo workspace:
```
<repo>/.agent/skills/design-for-simplicity/
```
Hoặc toàn cục: `~/.gemini/antigravity/skills/design-for-simplicity/`

## Cách dùng
- Skill tự kích hoạt khi agent code/thiết kế UI, hoặc khi yêu cầu "simplify", "review", "làm gọn".
- Gọi trực tiếp: "Use the design-for-simplicity skill to review src/features/report".
- Muốn luôn áp dụng: thêm một dòng vào CLAUDE.md / rules của Antigravity:
  `Always follow the design-for-simplicity skill when writing or reviewing code.`
