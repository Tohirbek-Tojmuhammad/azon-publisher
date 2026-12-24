"""Run tugagach navbat holatini (done/error/retries) xavfsiz saqlaydi.

Run uzoq (50 daqiqagacha) kutishi mumkin, shu vaqt ichida boshqalar queue.json ni
o'zgartirgan bo'lishi mumkin. Shuning uchun lokal natijani origin/main ustiga
id bo'yicha qo'shib, qayta urinib push qiladi (holat yo'qolmaydi, qayta joylanmaydi).
"""
import json
import subprocess
import sys

FIELDS = ["status", "media_id", "link", "published_at", "retries", "last_error", "bot_marked", "bot_msg"]


def sh(*a, check=True, **k):
    return subprocess.run(a, check=check, text=True, capture_output=True, **k)


def main():
    local = json.load(open("queue.json", encoding="utf-8"))
    changed = {i["id"]: i for i in local if i.get("status", "pending") != "pending" or i.get("retries") or i.get("bot_marked")}
    deleted = [p for p in sh("git", "ls-files", "-d").stdout.split("\n") if p]
    if not changed and not deleted:
        print("O'zgarish yo'q.")
        return
    sh("git", "config", "user.name", "azon-publisher")
    sh("git", "config", "user.email", "publisher@users.noreply.github.com")
    for attempt in range(6):
        sh("git", "fetch", "-q", "origin", "main")
        sh("git", "reset", "-q", "--hard", "origin/main")
        remote = json.loads(sh("git", "show", "origin/main:queue.json").stdout)
        n = 0
        for r in remote:
            it = changed.get(r["id"])
            if not it:
                continue
            # boshqa run allaqachon done qilgan bo'lsa, uni pasaytirmaymiz
            if r.get("status") == "done" and it.get("status") != "done":
                continue
            for f in FIELDS:
                if f in it and r.get(f) != it[f]:
                    r[f] = it[f]
                    n += 1
        with open("queue.json", "w", encoding="utf-8") as f:
            json.dump(remote, f, ensure_ascii=False, indent=2)
            f.write("\n")
        if deleted:
            sh("git", "rm", "-q", "--ignore-unmatch", "--", *deleted, check=False)
        sh("git", "add", "queue.json")
        if sh("git", "diff", "--cached", "--quiet", check=False).returncode == 0:
            print("Saqlanadigan yangilik yo'q.")
            return
        sh("git", "commit", "-q", "-m", "queue: status update")
        p = sh("git", "push", "-q", "origin", "HEAD:main", check=False)
        if p.returncode == 0:
            print(f"Holat saqlandi ({len(changed)} ta yozuv).")
            return
        print(f"push rad etildi, qayta urinish {attempt + 1}: {p.stderr[-200:]}")
    sys.exit("Holat saqlanmadi")


if __name__ == "__main__":
    main()
