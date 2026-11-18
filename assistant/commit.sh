#!/usr/bin/env bash
# assistant/ papkasidagi o'zgarishlarni qayta urinib push qiladi
set -u
git config user.name "azon-assistant"
git config user.email "assistant@users.noreply.github.com"
git add -A assistant
git diff --cached --quiet && { echo "o'zgarish yo'q"; exit 0; }
git commit -q -m "${1:-assistant: holat}"
for i in 1 2 3 4 5 6; do
  git pull -q --rebase origin main && git push -q origin HEAD:main && { echo pushed; exit 0; }
  sleep $((i*3))
done
exit 1
