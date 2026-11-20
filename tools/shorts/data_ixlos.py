# Ixlos ko'rsatuvi shortlari. Caption lines: (source start, text); auto-split into short chunks.
import os
SMALL = "Anasxon Mahmud · Said Jalolxon"
SEG = os.environ.get("SEG", "/tmp/rtv_seg")
RAW = os.environ.get("RAW", "/mnt/user-data/uploads/Downloads/RegistonTV_shorts/ixlos_work")
import os, subprocess
def mk(id, title, parts, lines, end=None, small=None):
    """parts: [(rawname, rawstart, a, b, cx)] in source seconds; cuts precise segments once."""
    segs, st, cxs = [], [], []
    for k, (rn, rs, a, b, cx) in enumerate(parts):
        out = f"{SEG}/{id[:2]}_{k}.mov"
        if not os.path.exists(out):
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{RAW}/{rn}", "-ss", f"{a - rs:.3f}", "-to", f"{b - rs:.3f}",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-c:a", "pcm_s16le", out], check=True)
        segs.append(out); st.append((a, b)); cxs.append(cx)
    d = dict(id=id, title=title, segs=segs, seg_times=st, cx=cxs, chunks=chunk(lines, end or parts[-1][3]))
    if small: d["small"] = small
    return d

def chunk(lines, end, maxc=28):
    out = []
    for k, (t, txt) in enumerate(lines):
        if txt is None: continue
        t2 = lines[k + 1][0] if k + 1 < len(lines) else end
        words = txt.replace('«', '"').replace('»', '"').split(); parts = []; cur = ""
        for w in words:
            if cur and len(cur) + 1 + len(w) > maxc:
                parts.append(cur); cur = w
            else:
                cur = (cur + " " + w).strip()
            if cur.endswith((".", "?", "!", ",", "»", ":")) and len(cur) > 12:
                parts.append(cur); cur = ""
        if cur: parts.append(cur)
        tot = sum(len(p) + 3 for p in parts); acc = 0
        for p in parts:
            out.append(f"{t + (t2 - t) * acc / tot:.2f} {p}")
            acc += len(p) + 3
    return "\n".join(out)

L09 = [
 (1626.2, "Parashutdan sakraydigan bir ayol haqida bo'lib qoldi."),
 (1629.7, "Bu ayol tepadan samolyotdan parashut bilan"),
 (1632.2, "tushayotgan paytda dovulga to'g'ri kelib qoladi."),
 (1636.4, "Uni parashuti bilan osmonga ko'tarib ketadi."),
 (1641.1, "Minus 50 darajada osmondan pastga tushmayapti."),
 (1643.6, "Aylanib yuribdi balandlikda."),
 (1645.6, "O'sha ayol bir amallab pastga tushgan, intervyu olishyapti."),
 (1650.6, "Aytadiki: «O'sha paytda men Xudoga duo qildim."),
 (1655.6, "Meni qutqargin deb duo qildim."),
 (1657.8, "Parashut aylanib yuribdi tepada. Keyin parashut yopildi."),
 (1661.2, "O'qdek tusha boshladim, toshdek.»"),
 (1663.4, "O'zi qilish imkoni yo'q."),
 (1668.2, "Yerga ozgina qolganda, yergacha shunday tushsa, o'lardi."),
 (1672.0, "Yerga ozgina qolganda yana ochilib ketdi. Yerga tushib oldim deyapti."),
 (1679.0, "Ya'ni muztar, chorasiz holatda duo qilgan insonning duosini kim ijobat qiladi?"),
 (1686.0, "Musulmon, kofir farqi yo'q."),
 (1688.5, "Hatto kofirlar ham tabiatan Alloh borligini biladi."),
 (1694.0, "Shunaqangi paytda xolis Allohning o'ziga duo qilib qoladi."),
 (1699.0, "Bu o'sha muztar ma'nosidagi chorasizlik."),
 (1703.2, "Alloh taolo bizga dunyoda yashashimiz uchun"),
 (1706.5, "sabablar dunyosini yaratgan. U sabablarni qilamiz."),
 (1711.0, "Masalan, o'tirib olib «Allohim, menga boylik ber, boylik ber» desangiz,"),
 (1714.1, "amal qilmasangiz, Alloh aytadiki: «Men senga sabab degan bir arqon"),
 (1717.6, "tushirib qo'yganman. Nega uni ushlamading?»"),
 (1720.0, "Ammo muztar holatda hech narsa yo'q."),
 (1724.0, "Na kuchi, na quvvati, na obro'si, na mol-mulki, na bola-chaqasi."),
 (1729.8, "Hech kim. Va biladiki, foyda qilsa, faqat Alloh yordam qiladi."),
 (1734.8, "Adashmasam, Ikrima ibn Abu Jahl"),
 (1738.4, "Rasululloh sollallohu alayhi vasallamga qarshi dushmanlik qildi."),
 (1742.0, "Oxiri Makka fathida qochib ketayotganda bir kemaga o'tiradi."),
 (1747.6, "To'lqin bo'lganda kemaning kapitani aytadiki:"),
 (1751.0, "«Endi bizni qutqarsa, Alloh qutqaradi."),
 (1753.8, "Ular ibodat qilib turgan har xil butlar, olihalar emas."),
 (1758.6, "Ularning tepasidagi eng kattasi qutqaradi.»"),
 (1762.0, "Shunda Ikrima aytdiki: «Agar bu kemada Alloh bizni qutqarsa,"),
 (1767.8, "demak, haq faqat shu."),
 (1769.6, "Agar sog'-omon quruqlikka chiqsam, albatta Muhammadning oldiga borib"),
 (1773.6, "kechirim so'rab, tavba qilaman», deb aytgan ekan."),
]

SHORTS = [
 dict(id="09_osmonda_qolgan_ayol", title="Osmonda qolgan|ayolning duosi", segs=[f"{SEG}/09a.mov", f"{SEG}/09b.mov"],
      seg_times=[(1626.2, 1705.11), (1705.11, 1777.63)], cx=[760, 250], chunks=chunk(L09, 1777.4)),
]

L10 = [
 (289.85, "Bir ustoz aytgandiki: insonning dunyodagi"),
 (295.4, "eng qimmat narsasi, bu dunyodan narigi dunyoga olib keta"),
 (299.6, "oladigan yagona narsasi qilgan ibodatlari, amallaridir."),
 (303.7, "Bu amallarning qabul bo'lishi ixlosiga"),
 (309.2, "bog'liq. Ixlos bilan qilingan amalni qilishning o'zi bilan"),
 (313.4, "kifoyalanmas ekan, uni sog'-salomat olib ketish ham"),
 (317.4, "bor ekan. Qarang, inson 30 yil ibodat qilgan. Salaflardan biri"),
 (323.9, "aytadiki: «30 yil birinchi safda namoz o'qidim."),
 (327.8, "Bir kun kechga qolib, ikkinchi safda bo'lib qoldim. Shu ikkinchi safda"),
 (331.8, "turganimda shunchalik xijolat bo'ldimki, odamlar «Bu shuncha yildan"),
 (336.8, "beri birinchi safda edi, bunga nima bo'ldi?» deydi, deb fikrimni"),
 (341.6, "o'sha narsa tortdi. Keyin o'zimdan xafa bo'lib ketdim. Demak, mening 30"),
 (346.6, "yil birinchi safda turib qilgan ibodatimga odamlarning"),
 (351.4, "fikrlari ham ta'sir qilgan ekan. O'sha ham menga kuch-quvvat bergan ekan."),
 (356.3, "O'sha ham meni oldinga harakat qildirgan ekan», deb o'zidan xafa bo'lib,"),
 (360.7, "«30 yillik namozimni qazo qildim», degan ekanlar."),
 (363.7, "Subhanalloh. Shuning uchun shayton insondan"),
 (366.8, "oladigan narsa… Masalan, biz hozirgi"),
 (372.4, "hayotimizdagi eng qimmatbaho narsalarimizni asraymiz."),
 (375.9, "Dunyoning eng qimmatbaho narsasi pul bo'lsa kerak, oltin bo'lsa"),
 (378.8, "kerak. Biz uni seyfga solamiz, bankka qo'yamiz, eplab-seplab asrashga harakat"),
 (385.0, "qilamiz. Chunki bunga toliblar ko'p. Ammo shaytonning insondagi eng katta"),
 (390.3, "talabi, olib qo'ymoqchi, habata qilmoqchi bo'lgan narsasi bu"),
 (394.7, "qilgan amali bo'lar ekan. Biz ko'pincha o'ylaymiz: shu narsani qildim,"),
 (400.1, "bu yozib qo'yildi, endi o'chmaydi deb. Lekin"),
 (403.4, "aslida hayotimiz davomida minnat qilib qo'ysak,"),
 (408.2, "bir kishiga aziyat berib qo'ysak, yoki o'zimizdan ajablanib qolsak,"),
 (412.0, "amallarimizning hammasi habata bo'lib, bo'sh qop bilan"),
 (416.8, "qolishimiz xavfi bor ekan."),
]
SHORTS.append(mk("10_30_yillik_namoz", "30 yillik namozimni|qazo qildim",
   [("r_10.mp4", 286, 289.8, 303.5, 375), ("r_10.mp4", 286, 303.5, 345.3, 385), ("r_10.mp4", 286, 345.3, 364.4, 380),
    ("r_10.mp4", 286, 364.4, 410.0, 260), ("r_10.mp4", 286, 410.0, 418.35, 345)], L10, end=418.35))

L14 = [
 (1392.5, "Tasavvur qiling, bir kishi mingta talabani o'z ichiga oladigan juda katta"),
 (1397.4, "madrasa qurdi. Mingta talabaga islomiy ilmlardan dars"),
 (1402.5, "beriladi. Hatto o'qituvchilarning oyligini ham ko'taradi. Talabalarga"),
 (1406.6, "maoshlar, hammasini o'z hisobidan qiladi. Lekin niyat ketib qoldi."),
 (1412.8, "«Boy, saxiy» deyishsin deb, mashhur bo'lish uchun shuncha qilgan amal."),
 (1417.3, "U yerdagilar foydalanib qolaveradi. Lekin bunga sababchi bo'lgan inson savobdan"),
 (1421.9, "mahrum bo'lib qoladi. Demak, Allohning huzuridagi mezon"),
 (1425.3, "amalning kattaligiga qarab emas,"),
 (1427.8, "xolislik, ixloslikning qanchaligiga qarab ekan."),
 (1430.3, None),
 (1361.2, "Ixlosning fazilati, mevalaridan: ozgina amal bo'lsa ham, bu barakali amal"),
 (1367.5, "hisoblanadi. Ozgina amalni ham ixlos juda katta qilib yuborishi"),
 (1371.2, "mumkin. Ibn Muborakning gaplari ekan: «Rubba amalin sog'irin tuazzimuhun niyya,"),
 (1375.8, "va rubba amalin kabirin tusog'g'iruhun niyya». Qancha kichik amal borki, uni niyat"),
 (1380.7, "katta qiladi. Ya'ni ixlos bilan niyat qilish katta qiladi. Qancha"),
 (1384.8, "katta-katta amallar borki, niyat ixlosli bo'lmaganidan, noto'g'ri"),
 (1391.2, "niyat bo'lganidan kichkina bo'lib ketadi."),
 (1391.9, None),
 (1521.6, "Ixlosning dunyodagi foydalaridan biri insonni har qanday noxushlikdan, og'irlikdan,"),
 (1528.4, "musibatlardan qutqarishi. Rasululloh sollallohu alayhi"),
 (1532.2, "vasallamning hadislarida keladi: uch kishi bir g'orga kirganda"),
 (1535.9, "tosh tushib, og'zi yopilib qoladi. Ular aytishadiki: «Bizni bu holatdan"),
 (1540.5, "qutqarsa, faqat xolis Alloh uchun qilgan ishimiz qutqaradi."),
 (1546.3, "O'shani o'rtaga qo'yib Allohdan so'raylik». Uchalasining ham"),
 (1550.0, "qilgan amali shunday ediki, faqat Allohning roziligi uchun, o'ziga"),
 (1553.6, "dunyoda zarar bo'lib turgan holatda ham faqat Alloh roziligi"),
 (1556.9, "uchun qilgan edi. Shu amal tufayli qutqarildilar. Hatto aytishadiki, u"),
 (1561.2, "odamlarning ichida bittasida shunday amal bo'lmaganda edi, ular chiqa"),
 (1565.0, "olmas edi. Bu ajoyib misol bo'ldi."),
]
SHORTS.append(mk("14_mingta_talabali_madrasa", "Madrasa qurdi,|savob olmadi",
   [("r_14a.mp4", 1360, 1392.4, 1430.3, 760), ("r_14a.mp4", 1360, 1361.0, 1391.9, 720),
    ("r_14b.mp4", 1515, 1521.6, 1549.2, 430), ("r_14b.mp4", 1515, 1549.2, 1567.2, 280)], L14, end=1567.2))

L11 = [
 (2826.1, "Bir ajoyib nukta, hangoma."),
 (2828.8, "Bahlul degan odam o'tgan tarixda, eshitgan bo'lsangiz kerak. Bahlul aqli noqis"),
 (2834.3, "bo'lgan, lekin haqiqatni gapiradigan odam bo'lgan. Bir joyga borsa, bir kishi"),
 (2837.8, "masjid qurib, masjidga ismini yozib qo'yibdi:"),
 (2840.8, "«Falonchi masjidi» deb. Keyin kechroq, hech kim bo'lmaganda, borib"),
 (2844.7, "haligini o'chirib, o'zining otini yozib qo'yibdi: «Bahlul masjidi» deb."),
 (2848.2, "Keyin ertalab qarasa, kelgan, ko'rgan,"),
 (2851.8, "bilgan: kim qilgan? Bahlul mashhur endi."),
 (2855.0, "Topib, jazolamoqchi bo'lishgan: «Nega Bahlulni yozib qo'yding?»"),
 (2858.7, "Desa: «Sen o'zingning isming nimaga yozding? Agar Alloh uchun"),
 (2862.5, "qilgan bo'lsang, kimning ismi yozilishining senga nima farqi bor?"),
 (2866.4, "Mening nomimda bo'ldi, sening nomingda"),
 (2869.4, "bo'ldi — nima farqi bor? Alloh uchun quriladigan masjid-da», degan."),
 ]
SHORTS.append(mk("11_bahlul_masjidi", "Bahlul masjidi|qissasi",
   [("r_11a.mp4", 2824, 2826.07, 2849.4, 790), ("r_11a.mp4", 2824, 2849.4, 2873.25, 860)], L11, end=2873.25))

L12 = [
 (3836.4, "Imom Movardiy, Abul Hasan, Qozil-quzot,"),
 (3838.9, "Iroqdagi Shofeiy mazhabining eng katta, zabardast"),
 (3841.8, "olimlaridan. «Al-Hoviy» degan kitoblari bor ekan, 20 tomlik. Eng mashhur,"),
 (3846.4, "bizning o'lkamizdagi mashhur kitoblardan biri — «Adabud-dunyo vad-din». Kitoblarini u"),
 (3851.7, "kishi vafotlarigacha e'lon qilmagan ekanlar. Yozgan kitoblari bir joyda"),
 (3856.6, "turar ekan. Eng yaqin do'stini chaqirib aytgan ekanlarki: «Shu sandiqda"),
 (3859.7, "kitoblarim bor. Bu kitoblarni nashr qilmadim. Nima uchun? Ichiga riyo"),
 (3865.3, "aralashib qolgan bo'lsa, Alloh buni qabul qilmaydi, deb qo'rqqanimdan."),
 (3869.8, "Menga o'lim kelgan paytda men qo'lingizni ushlab turaman. Agar"),
 (3874.2, "qo'lingizni qattiq siqsam, menga va'da bering, bu kitoblarni yoqib"),
 (3877.5, "yuborasiz yoki Dajla daryosiga tashlab yuborasiz. Agar qo'lingizni"),
 (3881.6, "mayin ushlab, qo'limni ochsam, bu kitoblarni nashr qilasiz», degan"),
 (3887.2, "ekan. O'lim vaqtida do'stining"),
 (3890.7, "qo'lini qattiq qismagan. Farishtani ko'rgandagi"),
 (3895.3, "insonning holati… Alhamdulillah, bugungacha «Adabud-dunyo vad-din»"),
 (3900.2, "kitobi o'qiladi, juda ko'p tillarga"),
 (3903.1, "tarjima qilingan. Chunki ba'zan olimlarning ichiga riyo…"),
 (3909.4, "Eng katta shayton hujumi olimlarga, ahli ilmlarga bo'lar ekan. Masalan, siz"),
 (3914.6, "dars berayotgan paytingizda atrofingizda odamlarning ko'p bo'lishi va sizni"),
 (3919.0, "tinglashlari sizga juda yoqadi. Agar sizdan olimroq"),
 (3923.0, "yoki tili burroqroq bir odam chiqsa va odamlar sizni tark qilib, unga ketadigan"),
 (3927.8, "bo'lsa, xafa bo'lishingiz amalingizning ichida bir muammo"),
 (3933.1, "borligini ko'rsatadi. Aslida xolis Alloh uchun dars beradigan odamga"),
 (3938.0, "farqi yo'q: bu insonlar sizning qo'lingiz bilan isloh bo'ladimi yoki"),
 (3941.5, "boshqasining qo'li bilanmi."),
 (3946.4, "Muhimi — ularning saodatga erishishi. Kimning qo'li bilan bo'lishi"),
 (3950.2, "siz uchun hech qanday farqi bo'lmasligi kerak."),
]
SHORTS.append(mk("12_movardiy_kitoblari", "Olim kitoblarini|nega yashirdi?",
   [("r_12.mp4", 3832, 3836.35, 3880.6, 230), ("r_12.mp4", 3832, 3880.6, 3913.9, 175),
    ("r_12.mp4", 3832, 3913.9, 3947.6, 255), ("r_12.mp4", 3832, 3947.6, 3953.1, 190)], L12, end=3953.1))

L13 = [
 (2739.0, "Lol qolasizki, 20 yil ro'za tutdi yoki umrbod"),
 (2742.8, "ro'za tutdi — xotini bilmadi, degan. Ertalab olgan ovqatini olib ketarkan,"),
 (2747.1, "yo'lda sadaqa berib yuborarkan. Kechqurun xuddi"),
 (2750.2, "ishdan qaytgandek kelib, kechki ovqat bilan iftor qilarkan. Shu bilan shuncha"),
 (2754.5, "yil ro'za tutgan, ayoli buni bilmagan."),
 (2756.35, None),
 (4123.0, "Masalan, yana aytadilarki, ayollari"),
 (4126.5, "kechasi tahajjudga turganini bilmas edi. Xuddi bolaning oldida"),
 (4132.2, "uxlagandek yotib, u uxlab qolgach ishini qilgandek, ayolining uxlab"),
 (4135.3, "qolishini kutar ekan. Keyin ayoli bezovta bo'lganini bilsa,"),
 (4139.9, "sekin yana yotib olardi. Yoki ertalab bir odam uyg'otgani kelsa,"),
 (4143.5, "ovozini qanday chiqarardi? Uyqusiragandek chiqarardi. Uxlab turgandek."),
 (4147.95, None),
 (4193.7, "Bir birodar aytadiki: «Mening bir do'stim bor edi. Uning duosi"),
 (4200.9, "qabul edi, hamisha. Biz borib «Shu haqida duo qilgin» desak, duo qilardi,"),
 (4204.7, "u qabul bo'lardi. Keyin men borib so'radim: «Bunga qanday erishgansan?»"),
 (4207.9, "U aytdiki: «Faqat bir shart bilan aytaman."),
 (4212.0, "Men toki hayot ekanman, buni hech kimga"),
 (4216.3, "aytmaysan, sir tutasan. Vafotimdan keyin mayli, aytsang bo'laveradi». Aytdiki: «Bir"),
 (4219.9, "kuni men haj qilayotgan edim. Masjidul Haromda bir"),
 (4224.6, "ayolning uxlab qolganini ko'rdim. Uning boldirlari ochilib qolgan edi. Keyin"),
 (4228.1, "ustimdagi ridoim bilan uning ustini yopib"),
 (4231.8, "ketdim. Buni faqat Alloh roziligi uchun qildim."),
 (4236.4, "Har gal Allohdan so'raganimda: «Allohim, o'sha ishim haqqi», deb o'rtaga qo'yib"),
 (4240.2, "so'rardim. Alloh hammasini berdi. Nimani so'ragan bo'lsam, berdi». Boya"),
 (4243.9, "aytdingiz-ku: amal kattaligi bilan emas, ixlosning kattaligi bilan"),
 (4248.6, "bo'ladi. Dunyomizda ham duolari qabul bo'ladigan xolis bandalar bor."),
 (4253.4, "Hatto ular o'zlarini shunchalik yashirishganki, oldiga kelsangiz"),
 (4259.1, "mensimasligingiz mumkin. Lekin duosi qabul. Balki Alloh taolo o'shalar"),
 (4264.2, "sababidan katta ofatlarni bermay turgan insonlar ham bor."),
]
SHORTS.append(mk("13_amallarini_yashirganlar", "20 yil ro'za tutdi,|ayoli bilmadi",
   [("r_13a.mp4", 2736, 2738.95, 2756.35, 300), ("r_13b.mp4", 4120, 4122.95, 4125.5, 340), ("r_13b.mp4", 4120, 4125.5, 4147.95, 300),
    ("r_13c.mp4", 4189, 4193.6, 4219.1, 235), ("r_13c.mp4", 4189, 4219.1, 4241.0, 225), ("r_13c.mp4", 4189, 4241.0, 4267.8, 240)], L13, end=4267.8))

SMALL_H = "40 Hadis · 9-dars"
L15 = [
 (506.85, "Payg'ambarimizning so'zlari davomida: «Fa innamaa"),
 (509.4, "ahlakallaziyna min qoblikum». Sizlardan avvalgi o'tgan ummatlarning"),
 (515.6, "aksari halokatga uchradi. Bilasiz: Od qavmi, Samud qavmi, Lut qavmi, Nuh"),
 (524.0, "qavmi. Oxirgi — Muso, Iso qavmlari. Bu qavmlar"),
 (530.9, "va boshqa biz bilmaganlarimiz, yuzlarchasi"),
 (535.4, "halokatga uchradilar. Ularning halokatga uchrashining eng asosiy sababi:"),
 (543.1, "«Kasratu masoilihim vaxtilofuhum alo anbiyoihim». Alloh ularga"),
 (549.6, "yuborgan payg'ambarlariga ko'p xilof ish qilishlari va"),
 (556.2, "payg'ambarni ojiz qoldirish uchun, payg'ambar bilan"),
 (560.8, "zidlashish uchun yo'q yerdagi savollarni to'qib, yo'q yerdagi"),
 (566.4, "savollarni o'ylab topib, o'zlarini ham, payg'ambarlarini ham qiynaganliklari"),
 (572.5, "eng asosiy sababdir. Savol yaxshi narsa, agar"),
 (579.8, "o'rganish maqsadida bo'lsa. Lekin tasavvur qiling: qarshingizga birov"),
 (585.3, "kelib savol beryapti: «Bu nima bo'ladi? Buning javobi nima?"),
 (590.6, "Buning hukmi qanaqa?» Ahmoq emassiz-ku, bilib turibsiz: u sizni"),
 (595.9, "imtihon qilyapti. Imtihon qilishga haqqi yo'q."),
 (600.3, "U sizni ojiz"),
 (604.5, "qoldirmoqchi, bir joyda xatoingizni"),
 (608.4, "ushlamoqchi bo'lib, sizga tuzoq qurib, savol beryapti. Bu savol"),
 (613.1, "berayotgan odam ilm olish uchun, o'rganish uchun savol"),
 (617.5, "beryapti deya olasizmi? Yo'q, albatta."),
 (620.65, None),
 (625.2, "Avvalgi qavmlarning halokatga uchrashining asosiy sababi mana shu"),
 (630.6, "tarzdagi savollarining ko'p bo'lganligi va payg'ambarlari"),
 (635.4, "«qil» degan narsani qilishda, «qilma» degan narsadan tiyilishda"),
 (642.4, "payg'ambarga itoat qilmaganliklari. Allohning rasuli"),
 (649.1, "biror narsani aytgan mahalda: «Nega endi bu bunaqa?» —"),
 (657.1, "bu savollarni aqli bor odam bermaydi. Chunki bu gap Payg'ambar so'zi."),
 (662.2, "Payg'ambar so'zi esa ma'sum vahiydir."),
]
SHORTS.append(mk("15_halokat_sababi", "Avvalgi qavmlarni|halok qilgan narsa",
   [("r_h1.mp4", 322, 506.8, 620.65, 480), ("r_h1.mp4", 322, 625.05, 664.25, 480)], L15, end=664.25, small=SMALL_H))

L16 = [
 (326.2, "Payg'ambarimizning so'zlariga diqqat qiling. U kishi aytyaptiki: «Men sizlarni"),
 (330.5, "biror narsadan qaytarsam» — bu mumkin emas, bu harom, buni qilma degan"),
 (336.2, "bo'lsam — batamom to'xta, taqa-taq to'xta, mutlaqo to'xta. «Imkon qadar"),
 (344.6, "to'xtagin» demayapti. «Kuching yetganicha qilmagin» demayapti."),
 (348.85, None),
 (371.2, "Agar biror ishdan, biror narsadan men sizlarni qaytargan bo'lsam, batamom"),
 (377.1, "qaytinglar, to'xtanglar. Lekin biror ishni qilishga buyurgan bo'lsam, u"),
 (381.7, "yerda mehnat bor, u yerda mashaqqat bor, harakat bor, jismoniy amal bor."),
 (388.5, "«Fa'tu minhu mastato'tum» — toqatingiz yetganicha qilinglar."),
 (394.8, "Sog' odam sog'ligiga yarasha qilsin. Muqim odam muqimligiga yarasha qilsin."),
 (401.9, "Boy odam boyligiga yarasha qilsin. Kasal esa kasalligiga yarasha. Kasal holida"),
 (409.4, "qanchasiga toqati yetyapti? Shuni qilsin. Aytaylik, Payg'ambarimiz"),
 (415.4, "yetimning boshini silashni buyurdilar. Miskinlarga, bechoralarga sadaqa-ehson"),
 (420.0, "qilishga buyurdilar. Farz emas, albatta. Lekin buyurildik. Bir"),
 (424.6, "kambag'al, o'z bola-chaqasini zo'rg'a oyligi bilan boqayotgan odam"),
 (430.2, "bilan boy-badavlat odam ikkalasi teng bo'la oladimi? Adolatdanmi? Yo'q,"),
 (436.5, "albatta. Toqat mana shu yerda"),
 (440.9, "davraga kiradi: toqatim yetgancha qildim. O'sha kambag'al bechora"),
 (445.8, "yetim bolasi bor qo'shnisiga qotgan bo'lsa ham bir burda non chiqarib"),
 (451.7, "yuborsa, uning toqati shu edi. Uning imkoni shu edi. Payg'ambarimiz shuni"),
 (455.8, "demoqchilar: toqatingga yarasha qilgin. Lekin qilgin!"),
 (460.7, "Endi boy-badavlat odam «Yetimning boshini silayapman» deb qotgan non uzatsa,"),
 (466.0, "undan qabul qilinadimi? «Ey oshna, sizning toqatingiz bu emas edi. Sizning"),
 (471.2, "toqatingiz tepalarda edi. Sizning saviyangiz ancha baland edi-ku."),
 (476.3, "Nega bunday qildingiz?» deyilmaydimi? Buni har kim o'ziga o'zi deyishi kerak. Demak,"),
 (482.2, "islomda, shariatda qaytarilgan, harom qilingan narsalarda"),
 (487.7, "«Qaytolmadim, ilojim bo'lmadi, o'zimni to'xtata olmadim» —"),
 (492.9, "bu uzrlar ketmaydi. Ammo bajarilishi kerak bo'lgan amallarda esa"),
 (498.1, "toqatimiz, imkonimiz hisobga olinadi, degan"),
 (503.8, "ma'noni beradi."),
]
SHORTS.append(mk("16_toqatingga_yarasha", "Toqatingga yarasha|qil, lekin qil!",
   [("r_h1.mp4", 322, 326.15, 348.85, 480), ("r_h1.mp4", 322, 371.15, 506.4, 480)], L16, end=506.4, small=SMALL_H))

SMALL_Z = "\"Ajoyib-g'aroyib izohlar\" ko'rsatuvi"
L17 = [
 (356.0, "Nima uchun ko'zimizga yosh keladi? Agar buni qalbimiz, iymonimiz bilan"),
 (360.1, "eshitsak… Sizga bitta misol aytaman. Loy suvoq qilingan uyga"),
 (364.0, "kirganmisiz? Bo'yalmagan, shunday loy suvoq eski uylar."),
 (368.0, "Loy suvoq qilingan uyga bir oz suv sepsangiz, undan chiqqan"),
 (372.6, "iforni — hid deymizmi? — odam qanday maza qiladi! Bilasizmi, nimaga?"),
 (376.6, "Asli otamiz tuproqdan yaratilgani uchun"),
 (379.8, "o'shanga tortadi-da. Aslimiz tuproqqa tortadi."),
 (382.8, "Shuning uchun tuproqning hidi insonga yoqadi."),
 (387.6, "Yozda ham, bilasizmi, issiq kunlarda kun qaytgandan keyin, asrdan"),
 (392.8, "keyin ko'p mahallalarda suv sepishadi. O'zimiz ham suv"),
 (397.5, "separdik hovliga. O'sha issiqda yerning issig'ini bosadi-da suv."),
 (403.4, "Keyin sekin-sekin yumshoq shabada keladi. Salqin"),
 (406.5, "bo'lgandan keyin yerning hidi chiqadi. Rosa yoqimli bo'ladi."),
 (410.4, "Men nima demoqchiman: bizning asl joyimiz, vatanimiz jannat bo'lgani uchun… Inson"),
 (415.6, "ona-vatanini, tug'ilib o'sgan hovlisini eslagan paytda yig'isi"),
 (420.3, "keladi-ku. Xuddi shunday. Jannatni eslaganda nima uchun yig'laymiz? Chunki"),
 (424.5, "aslimiz jannatdan chiqqan. Shuning uchun eslaganda yig'laymiz. Alloh"),
 (428.8, "hammamizga jannatga qaytishni nasib qilsin."),
 (430.7, None),
 (452.8, "Ustoz, ko'z yosh haqida ozgina aytsangiz."),
 (454.9, "Ulamolar ko'z yoshlarning bir necha turini"),
 (457.8, "sanab o'tishgan. Ba'zilarini aytaman: biror narsani sog'inib yig'lash —"),
 (462.1, "yaqin kishingizni, yaxshi ko'rgan insoningizni sog'inib yig'laysiz. Yana"),
 (466.2, "boshingizga qiyinchilik, musibatlar kelgan paytda alamdan yig'laysiz."),
 (470.4, "Aytadilarki, erkak kishi yig'laydigan bo'lsa, ko'zidan yosh chiqadigan bo'lsa,"),
 (474.2, "bilingki, u odamning g'amlari tog'lardan oshib ketgan bo'ladi. Yana o'sha"),
 (478.7, "qiyinchilik, g'am-tashvishlardan, biror narsani sog'inib yig'lashi mumkin."),
 (482.7, "Lekin olimlar buning oxiriga ajoyib izoh yozishadi: bilingki, bu yig'ilar, bu"),
 (487.3, "tomchilarning eng a'losi Alloh taolodan qo'rqib yig'lashdir."),
 (492.0, "Jannatni sog'inib yig'lash, Alloh taolodan qo'rqib yig'lashdir, dedilar."),
]
SHORTS.append(mk("17_nega_yiglaymiz", "Jannatni eslasak|nega yig'laymiz?",
   [("r_z1.mp4", 350, 355.9, 367.9, 785), ("r_z1.mp4", 350, 367.9, 428.5, 760), ("r_z1.mp4", 350, 428.5, 430.7, 775),
    ("r_z1.mp4", 350, 452.8, 455.5, 640), ("r_z1.mp4", 350, 455.5, 495.45, 735)], L17, end=495.45, small=SMALL_Z))

L18 = [
 (1258.0, "Bir"),
 (1259.6, "inson cho'kayotgan paytida: «Ey Alloh, meni qutqargin», deydi. Birozdan bir kema"),
 (1264.1, "keladi-da: «Kel, seni tortib olay», desa, «Yo'q, Alloh qutqaradi meni», deydi. Ketadi."),
 (1268.0, "Yana bir kema keladi. «Ey Alloh, qutqargin meni», desa, bir kema keladi. Yana"),
 (1272.4, "kema kelib: «Kel, seni qutqarib olay», desa, «Yo'q, meni Alloh qutqaradi», deydi."),
 (1275.8, "Keyin birozdan cho'kib o'ladi. Bu misol tariqasida keltirilgan"),
 (1279.5, "hikoya. «Ey Robbim, sendan qutqarishingni so'radim, sen meni qutqarmading», deganda"),
 (1283.8, "Alloh aytadi: «Ikkita kema jo'natilmadimi senga?» deydi."),
 (1286.95, None),
 (1223.6, "Chunki chiroyli misollar keltirilgan."),
 (1225.2, "O'sha uch daqiqalik videoni ko'rsalaringiz: orqasidan Fir'avn"),
 (1229.9, "quvlab kelayotganda borarga joy topolmayotgan Musoga"),
 (1234.9, "dengizni ochib, Robbi yordam bermadimi? O'sha Robb seni, nolangni"),
 (1240.9, "eshitmaydimi, dardingni? Yoki o'sha baliqning qornida, zulmatlarning zulmatida bo'lgan"),
 (1247.2, "Yunus alayhissalomning duosini Robbi eshitmadimi? O'sha Robb senga yordam"),
 (1251.2, "bermaydimi, degan chiroyli misollar bor."),
 (1253.45, None),
 (1287.2, "Ya'ni o'zimizga kerakli paytda bunday videolar, bunday"),
 (1292.0, "nasihatlar chiqib qolishi Alloh taoloning tavfiqi bilan bo'ladi. Bu narsa"),
 (1297.2, "bilan inson hayotini o'zgartirib, o'ziga kelib olib, bundan keyin esdan"),
 (1302.6, "chiqarmasdan davom etishi kerak bo'ladi."),
]
SHORTS.append(mk("18_ikkita_kema", "Ikkita kema|jo'natilmadimi?",
   [("r_z4.mp4", 1220, 1257.95, 1286.95, 695), ("r_z4.mp4", 1220, 1223.6, 1253.45, 520),
    ("r_z4.mp4", 1220, 1287.0, 1296.5, 760), ("r_z4.mp4", 1220, 1296.5, 1305.25, 660)], L18, end=1305.25, small=SMALL_Z))

L21 = [
 (545.95, "«Farzandi yo'qlarning yashashga haqqi yo'q emish, yomon yuqumli kasaldek qarashadi"),
 (551.0, "bizga. Bizni qo'shmaydi», ya'ni davralarga qo'shmaydi,"),
 (555.5, "deyapti. «Axir bu sinov-ku, tushunmaydiganlar juda ko'p», deyapti."),
 (560.0, "Qur'oni karimda oyat bor: Alloh taolo xohlaganiga o'g'il beradi, xohlaganiga"),
 (564.5, "qiz beradi, xohlaganiga o'g'il-qizni juft-juft qilib beradi, egizaklar beradi"),
 (569.2, "va xohlaganini bepusht qiladi. Kimgadir farzand bermaydi. Farzand bo'lib,"),
 (575.2, "xalqqa, yurtga, odamlarga zarar keltiradigan battar bir farzand"),
 (581.5, "bo'lgandan ko'ra, farzand bo'lmagani yaxshiroq bo'ladi bir tomondan. Ya'ni"),
 (585.8, "umumiy olib qaraganda, farzandsizlik bu yomon degani emas. Farzandi bor-u, lekin"),
 (591.0, "xalqqa yomonlik qiladigan inson bo'ladigan bo'lsa, o'sha farzanddan"),
 (595.2, "ko'ra farzandsizlik yaxshi emasmi? «Nimaga buni farzandsiz qilding? Nimaga buni"),
 (599.1, "farzandli qilding?» — bu Alloh taoloning ishiga aralashish bo'ladi."),
 (601.8, "Bu Allohning ishi. Alloh o'zi biladi hikmatini. Kimga"),
 (605.9, "farzand bersa ham, kimga bermasa ham, kimga kechroq beradigan bo'lsa ham — bu"),
 (609.9, "insonning qo'lidagi narsa emas. Bu xuddi shunga o'xshaydi: ayol kishi"),
 (614.3, "o'g'il tug'sa, «Nega qiz tug'madi?», yoki qiz tug'sa,"),
 (617.2, "«Nega o'g'il tug'mading?» deb urishadiganlar. Xuddi o'g'il-qiz qilish"),
 (620.6, "ayol kishining qo'lida bo'lgandek urishadigan erkaklar"),
 (624.1, "bo'ladi-ku. Allohning ishiga aralashishga haqqimiz yo'q. Hech kimning haqqi yo'q."),
]
SHORTS.append(mk("21_farzandsizlik", "Farzandsizlik —|Allohning sinovi",
   [("r_z2.mp4", 536, 545.95, 548.8, 395), ("r_z2.mp4", 536, 548.8, 572.9, 750), ("r_z2.mp4", 536, 572.9, 606.9, 750),
    ("r_z2.mp4", 536, 606.9, 624.7, 745), ("r_z2.mp4", 536, 624.7, 626.55, 760)], L21, end=626.55, small=SMALL_Z))

L22 = [
 (724.7, "Keyingi izoh, ustoz. Dilobar: «Alloh o'zi kechirsin, men erimni ko'p"),
 (728.8, "rashk qilib, qalbini og'ritib qo'yyapman. Gumon qilaman, lekin uni Alloh uchun yaxshi"),
 (732.9, "ko'raman». Endi shu tili bilan ozor beryapti shekilli."),
 (737.3, "Ayollar ehtiyot bo'lishi kerak bu narsadan. Haqiqiy rashk qachon bo'ladi?"),
 (741.4, "Nimadan bo'ladi? Haqiqiy rashk — Alloh taolo qaytargan ishlarni qilgan paytda"),
 (747.8, "rashk qilish bo'ladi. Payg'ambar alayhissalomdan bitta hikoya aytib beraman."),
 (751.0, "Sal uzayib ketsa ham. Necha marta aytib bergan bo'lsam ham, baribir"),
 (754.9, "ichim jo'shib ketadi. Bir kishi kelib"),
 (758.5, "aytadi: «Ey Rasululloh, uyga keldim. Masalan, uyimda ayolim boshqa bir"),
 (762.6, "erkak bilan bo'lsa, nima qilaman?» dedi. Payg'ambar alayhissalom bu odamga"),
 (766.7, "javob berishlarini kutib o'tirmasdan Sa'd degan sahoba aytdilarki: «Men"),
 (770.5, "bo'lsam, qilich bilan ikkalasini ham chopib tashlayman», dedilar. Juda ham qattiq"),
 (773.9, "rashkchi bo'lganlar. Shunda Payg'ambar alayhissalom aytdilar: «Sa'dning rashkidan"),
 (777.8, "ajablanyapsizlarmi? Allohga qasam, men Sa'ddan ham ko'ra qattiqroq"),
 (782.2, "rashk qilaman», dedilar. «Alloh taolo mendan ham ko'ra qattiqroq rashk qiladi»,"),
 (786.2, "dedilar. Alloh bandasini rashk qiladi. Nima uchun rashk qiladi? Bandasi zino"),
 (791.2, "qiladigan bo'lsa, ochiq-sochiq yuradigan bo'lsa, fahsh ishlarni"),
 (794.6, "qiladigan bo'lsa, Alloh taolo bandasini rashk qiladi. Payg'ambar alayhissalom"),
 (797.9, "ham ummatlarini gunoh ish qilsa rashk qiladilar. Demak, haqiqiy rashk —"),
 (802.2, "insonni harom ish qilishdan qizg'onish bo'ladi."),
]
SHORTS.append(mk("22_haqiqiy_rashk", "Haqiqiy rashk|qachon bo'ladi?",
   [("r_z2.mp4", 536, 724.7, 731.6, 760), ("r_z2.mp4", 536, 731.6, 736.5, 570), ("r_z2.mp4", 536, 736.5, 749.0, 960),
    ("r_z2.mp4", 536, 749.0, 779.0, 705), ("r_z2.mp4", 536, 779.0, 796.9, 770), ("r_z2.mp4", 536, 796.9, 805.75, 680)], L22, end=805.75, small=SMALL_Z))

L19 = [
 (1651.2, "Xususan, qaynonalar, sizning qizingizga birov zulm qilishini xohlaysizmi? Hech"),
 (1655.8, "qachon xohlamaysiz. Shunday ekan, nega siz boshqalarning qiziga zulm qilasiz?"),
 (1660.1, "Payg'ambar alayhissalom bir sahobani ko'rib qoldilar: quli xato qilganligi"),
 (1665.1, "uchun kaltaklab, urib turgan edi. So'ngra Payg'ambar alayhissalom"),
 (1668.3, "aytdilarki: «Sen bunga qanchalik kuching yetib turgan bo'lsa, Alloh taoloning senga"),
 (1673.0, "undan ham ko'proq kuchi yetadi», dedilar. Haligi sahoba o'sha paytda eshitib:"),
 (1676.6, "«Ey Rasululloh, Alloh taolo uchun ozod qilib yubordim», dedilar. O'sha paytning"),
 (1680.1, "o'zida qulni ozod qilish degani bitta mashinadan voz kechish degani edi"),
 (1683.9, "yoki bitta tuyadan voz kechish degani. Qullar qimmat turadi."),
 (1687.5, "Uncha-muncha odamning quli bo'lmaydi. Quli bor odam podshoh hisoblanadi."),
 (1691.2, "Shunday bo'lsa ham aytdi: «Ey Rasululloh, Alloh uchun ozod qilib yubordim shu"),
 (1694.8, "qulni». Payg'ambar alayhissalom aytdilarki: «Agar shunday qilmaganingda"),
 (1698.0, "edi, do'zaxga tushar eding», dedilar. Qaynonalar, ehtiyot bo'linglar, kelinlar"),
 (1702.5, "cho'ri emas. To'g'ri, o'g'lingiz sizni rozi qilishga harakat qilishi kerak. Lekin"),
 (1708.7, "so'ramasdan kirish… yoki hatto ba'zilardan savol bo'ldiki: o'g'li bilan"),
 (1713.4, "kelin yaxshi yashab yuribdi. Bir-birini yaxshi ko'radi. Lekin qaynonaga"),
 (1717.2, "yoqmayapti-da. Bu yerda, masalan, kelin bilan qaynona orasida"),
 (1721.1, "qandaydir gap o'tgan bo'lishi mumkin. Lekin er-xotin bir-birlari bilan"),
 (1725.2, "yaxshi yashayapti, bir-birini yaxshi ko'radi. «Lekin undan voz kechasan,"),
 (1729.8, "ayolingning taloqini berasan», deb o'g'lini majburlash — bu zulm bo'ladi."),
 (1734.1, "Ehtiyot bo'linglar ko'proq. Bu menimcha farzandini qizg'onishdan chiqsa kerak."),
]
SHORTS.append(mk("19_qaynonalar", "Qaynonalar,|ehtiyot bo'linglar!",
   [("r_z5.mp4", 1620, 1651.2, 1652.3, 745), ("r_z5.mp4", 1620, 1652.3, 1674.8, 745), ("r_z5.mp4", 1620, 1674.8, 1692.1, 900),
    ("r_z5.mp4", 1620, 1692.1, 1712.6, 755), ("r_z5.mp4", 1620, 1712.6, 1738.45, 735)], L19, end=1738.45, small=SMALL_Z))

L20 = [
 (890.9, "Bu ayollarni pastga urish emas. Agar birov ayollarni"),
 (893.3, "pastga uradigan bo'lsa, ayollar, sizlar aytinglar: Qur'onda Niso surasi bor —"),
 (899.0, "«Ayollar» deb nomlangan. «Erkaklar» degan sura yo'q. Islomda eng birinchi islomga"),
 (904.3, "kelgan, Payg'ambar alayhissalomga iymon keltirgan — ayol kishi. Xadicha"),
 (908.1, "onamiz bo'ladilar. Eng birinchi shahid bo'lgan — Sumayya roziyallohu anho, Ammor"),
 (912.4, "ibn Yosirning onalari bo'ladilar. Mana sizlarning obro'yingiz qanchalik!"),
 (916.4, "Shuning uchun ayollarni pastga uradigan inson xato qiladi. Ayollarni pastga"),
 (921.0, "uradigan inson, umumiy ravishda aytmoqchimanki, o'zining onasini ham pastga"),
 (924.3, "urgan bo'ladi-da. Chunki biz ayollardan tarqalganmiz-ku. Ayol zoti dunyoga"),
 (928.5, "keltirgan-ku bizni ham. Masalan, ba'zilar aytishi mumkin: «Payg'ambar alayhissalom"),
 (933.1, "ayollarni aqli past va dini noqis deganlar-ku». Bu Payg'ambar alayhissalomdan"),
 (938.6, "hasha, hech qachon. Payg'ambar alayhissalom ayollarni pastga urish"),
 (941.9, "niyatida emas. Ularning xilqatini, ularning sifatini bu yerda bayon qilib"),
 (945.6, "aytganlar. Ular hissiyot bilan yashaydi, shunday yashashi ham"),
 (948.7, "kerak-da ayollar. Ayollar ham erkak sifat bo'ladigan bo'lsa, kim bolalarga sabr qila"),
 (953.1, "oladi, kim farzandni tarbiya qila oladi? Bu o'ziga xos, yarashadigan,"),
 (957.7, "o'ziga munosib sifat. Payg'ambar alayhissalom aytganlari, masalan, uzrli"),
 (961.1, "bo'lgan paytda namoz o'qimasligi yoki ro'za tutmasligi ayollarga munosib"),
 (965.8, "bo'lgan sifat. Payg'ambar alayhissalom o'sha uzrli holat"),
 (969.2, "bo'lishini Alloh taolo Odamning qizlariga yozdi, peshonasiga bu narsani, deganlar."),
 (972.8, "Oldindan yozilgan bu narsa. «Aqli noqis» deb nimani aytganlar? Misol"),
 (977.8, "qilib, ikkita ayolning guvohligi bir erkak kishining guvohligiga to'g'ri keladi,"),
 (981.6, "deganlar. Ba'zilar «tovuq miya» deb ayollarni kamsitadi — bu boshqa bo'ladi."),
 (986.0, "Ayollarni kamsitadigan bo'lsak, o'zimizni dunyoga keltirgan onamiz ham o'shaning ichiga"),
 (990.1, "kirib ketib qoladi. Ummahatul mo'minin — onalarimiz, Payg'ambar alayhissalomning"),
 (994.2, "pok zavjalari ham bu umumiy gaplarning ichiga kirib ketib qoladi. Ehtiyot"),
 (997.9, "bo'lishimiz kerak."),
]
SHORTS.append(mk("20_ayollarni_kamsitmang", "Ayollarni|pastga urmang",
   [("r_z3.mp4", 865, 890.9, 902.6, 960), ("r_z3.mp4", 865, 902.6, 909.0, 700), ("r_z3.mp4", 865, 909.0, 920.2, 960),
    ("r_z3.mp4", 865, 920.2, 933.0, 690), ("r_z3.mp4", 865, 933.0, 946.1, 960), ("r_z3.mp4", 865, 946.1, 960.2, 670),
    ("r_z3.mp4", 865, 960.2, 975.2, 960), ("r_z3.mp4", 865, 975.2, 986.0, 765), ("r_z3.mp4", 865, 986.0, 998.6, 960)], L20, end=998.6, small=SMALL_Z))
