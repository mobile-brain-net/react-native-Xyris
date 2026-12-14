import { formatIrisWhen, irisStageWords, type IrisBloom } from "./state";

function escapeIrisPage(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function renderIrisPage(bloom: IrisBloom): string {
  const rows =
    bloom.blooms.length === 0
      ? `<p class="empty">The bloom is still at its first open stage.</p>`
      : `<ul>${bloom.blooms
          .map((row) => {
            const words = irisStageWords(row.stage);
            return `<li><span>${escapeIrisPage(row.note)}</span><em>${escapeIrisPage(words)} · ${escapeIrisPage(formatIrisWhen(row.at))}</em></li>`;
          })
          .join("")}</ul>`;
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<style>
  body { margin: 0; padding: 24px 20px 48px; background: #06122A; color: #E8F7FF; font-family: sans-serif; }
  h1 { font-size: 28px; margin: 0 0 8px; }
  .lead { color: #0BBBEF; font-size: 16px; margin: 0; }
  ul { list-style: none; padding: 0; margin: 16px 0 0; }
  li { padding: 12px 0; border-top: 1px solid #102040; font-size: 18px; font-weight: 700; }
  em { font-style: normal; display: block; margin-top: 2px; color: #0BBBEF; font-size: 14px; font-weight: 600; }
  .empty { color: #8AA4B8; font-size: 16px; }
</style>
</head>
<body>
  <h1>Saved blooms</h1>
  <p class="lead">The bloom is showing ${escapeIrisPage(irisStageWords(bloom.stage))}.</p>
  ${rows}
</body>
</html>`;
}
