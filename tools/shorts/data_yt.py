# Registon YouTube ko'rsatuvlaridan shortlar (Nov 2026): 40 Hadis 11-dars, Muhammad alayhissalom hayoti 5-qism.
# Manba vaqtlari ko'rsatuv faylidagi soniyalar; RAW papkada -c copy bilan kesilgan bo'laklar (rawstart = bo'lak boshi manbada).
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
os.environ.setdefault("RAW", "/mnt/user-data/uploads/Downloads/Registon TV/RegistonTV_shorts/yt_work")
os.environ.setdefault("SEG", "/tmp/rtv_seg_yt")
os.makedirs(os.environ["SEG"], exist_ok=True)
import os, subprocess
def mk(id, title, parts, lines, end=None, small=None):
    """parts: [(rawname, rawstart, a, b, cx)] in source seconds; cuts precise segments once."""
    segs, st, cxs = [], [], []
    for k, (rn, rs, a, b, cx) in enumerate(parts):
        out = f"{os.environ["SEG"]}/{id[:2]}_{k}.mov"
        if not os.path.exists(out):
            subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-y", "-i", f"{os.environ["RAW"]}/{rn}", "-ss", f"{a - rs:.3f}", "-to", f"{b - rs:.3f}",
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


SMALL = "Registon TV"
SMALL_H11 = "40 Hadis · 11-dars"
SHORTS = []

# ---- 23: Imom Hasan nimadan voz kechdi? (src 149.86–297.80) ----
W, CL = 525, 355   # crop x: wide shot / close-up
R = ("h_src_140.mp4", 139.32)
_sh = [(149.78, 168.92, W), (168.92, 175.00, CL), (175.00, 194.32, W), (194.32, 199.36, CL), (199.36, 211.80, W),
       (211.80, 215.60, CL), (215.60, 234.80, W), (234.80, 240.08, CL), (240.08, 266.60, W), (266.60, 277.92, CL), (277.92, 297.80, W)]
L23 = [
 (149.80, "Imom Hasan roziyallohu anhu"),
 (152.10, "Payg'ambar sollallohu alayhi vasallamning nabiralari,"),
 (155.50, "Ali ibn Abu Tolibning o'g'illari, Payg'ambarimizning qizlari Fotima onamizning"),
 (162.06, "o'g'illari."),
 (163.53, "Rasululloh sollallohu alayhi vasallam Imom Hasan va Imom Husaynni"),
 (169.06, "\"Rayhonatayya fil janna\","),
 (172.04, "\"Jannatdagi ikki rayhonim\""),
 (175.30, "deb marhamat qilganlar."),
 (178.47, "Boshqa bir joyda esa Hasan va Husaynni"),
 (182.38, "\"Sayyida shababi ahlil janna\","),
 (186.18, "\"Jannatdagi yigitlarning eng ulug'laridir\", deb"),
 (191.53, "bu ikki nabiralari haqida xabar berganlar."),
 (194.41, "Imom Husayn roziyallohu anhu"),
 (197.90, "Karbaloda"),
 (199.50, "mazlumlarcha shahid bo'ldilar,"),
 (202.22, "bir fitnaning qurboni bo'lib ketdilar."),
 (205.13, "Imom Hasan roziyallohu anhu esa"),
 (208.33, "Payg'ambarimiz bashorat berganlaridek, Islom ummatini —"),
 (214.09, "parchalanib qolgan,"),
 (215.85, "ayrilib,"),
 (217.10, "ikki bo'lakka bo'linib qolgan ikki katta"),
 (220.30, "musulmon jamoasining orasini"),
 (222.92, "isloh qilishlikdek"),
 (224.81, "o'z hayotidagi eng katta"),
 (228.20, "g'oyani amalga oshirdilar. Payg'ambarimizning bashoratlarini"),
 (232.49, "haqiqatga aylantirdilar. Otalari Ali roziyallohu anhu vafot etganlaridan so'ng"),
 (238.86, "xalifalik maqomiga"),
 (242.86, "o'tirgan Imom Hasan roziyallohu anhu"),
 (246.47, "olti oy atrofida"),
 (248.26, "xalifalikni davom ettirganlaridan so'ng,"),
 (252.68, "Muoviya roziyallohu anhu bilan — ya'ni ikkinchi tarafning"),
 (256.62, "lideri,"),
 (257.74, "boshlig'i bo'lgan, u ham sahobiy kishi —"),
 (261.77, "Muoviya roziyallohu anhu bilan"),
 (265.35, "sulh tuzdilar"),
 (266.73, "va o'z ixtiyorlari bilan,"),
 (269.03, "ummatning birligi uchun, barobarligi uchun,"),
 (272.71, "ummatning"),
 (273.99, "tafriqaga tushishining oldini olish uchun Imom Hasan roziyallohu anhu"),
 (280.55, "vazifadan voz kechdilar,"),
 (282.82, "xalifalik maqomini"),
 (284.87, "Muoviya roziyallohu anhuga"),
 (287.30, "topshirdilar va"),
 (289.00, "Payg'ambarimizning bashoratlari ro'yobga chiqdi."),
 (292.01, "Islom ummatining birligi, barobarligi uchun"),
 (295.24, "juda katta bir fidokorlik qildilar."),
]
SHORTS.append(mk("23_imom_hasan", "Imom Hasan|nimadan voz kechdi?",
   [(R[0], R[1], a, b, cx) for a, b, cx in _sh], L23, end=297.80, small=SMALL_H11))

# ---- 24: Qalbingizni tirnaydigan narsani tark qiling (src 297.99–399.25) ----
R2 = ("h_src_290.mp4", 287.951)
_sh24 = [(297.99, 299.24, 584), (299.24, 302.00, 407), (302.00, 325.32, 574), (325.32, 328.64, 393), (328.64, 346.96, 571),
         (346.96, 352.48, 417), (352.48, 373.60, 628), (373.60, 382.24, 408), (382.24, 399.25, 541)]
L24 = [
 (297.99, "Bu hadisni"),
 (300.55, "aynan mana shu ulug' zot — Imom Hasan roziyallohu anhu rivoyat qiladilar"),
 (305.83, "va aytadilarki: \"Men"),
 (307.46, "Rasululloh sollallohu alayhi vasallamdan yod oldim\"."),
 (312.10, "Boshqa bir rivoyatda esa:"),
 (313.96, "\"Men"),
 (314.89, "apadadamdan\", —"),
 (317.13, "ya'ni dadamdan. Apadadamiz — dadamiz,"),
 (320.52, "har xil lahjalarimizda har xil aytiladi."),
 (324.14, "\"Apadada\" deymiz. \"Men apadadamdan\". Apadadalari kim edi? Rasululloh edilar."),
 (330.34, "Ona tomondan bobolari."),
 (332.97, None),
 (334.76, "Yod oldim quyidagi so'zlarni, u zot aytar edilar:"),
 (340.17, "\"Da' ma yaribuka"),
 (342.60, "ila ma la yaribuka\"."),
 (345.93, "Qalbingizni shubhaga soladigan,"),
 (348.78, "qalbingizni tirnaydigan, qalbingizda g'ashlik uyg'otadigan, ya'ni shubhali narsalarni"),
 (355.08, "tark qiling,"),
 (356.62, "\"ila ma la yaribuka\" —"),
 (359.98, "shubha qilmagan,"),
 (361.64, "g'ash bo'lishga sabab bo'lmaydigan,"),
 (364.04, "qalbingizni tirnamaydigan,"),
 (366.06, "xotirjam"),
 (368.14, "yesa, ichsa, amal qilsa bo'ladigan"),
 (371.08, "amallarga qarab"),
 (372.71, "yuzlaning. Bu Payg'ambar sollallohu alayhi vasallamning qisqa"),
 (377.77, "va"),
 (378.50, "lo'nda, ma'no-mazmunni aynan aytadigan"),
 (381.35, "so'zlari edi. Bor-yo'g'i bir satr."),
 (383.98, "\"Da' ma yaribuka\" —"),
 (386.34, "sizni shubhaga soladigan narsalarni tark qiling,"),
 (389.96, "\"ila ma la yaribuka\" — sizni shubhaga solmaydigan narsalarga"),
 (395.75, "almashtiring,"),
 (396.81, "ularga qarab yuring,"),
 (398.54, "dedilar."),
]
SHORTS.append(mk("24_qalb_tirnaydigan", "Qalbingizni|tirnaydigan narsa",
   [(R2[0], R2[1], a, b, cx) for a, b, cx in _sh24], L24, end=399.25, small=SMALL_H11))

# ---- 25: Hadislar bizgacha qanday yetib kelgan? (src 481.88–659.70) ----
_sh25 = [(481.88, 504.28, 565), (504.28, 518.04, 384), (518.04, 550.04, 584), (550.04, 573.80, 406), (573.80, 593.76, 564),
         (593.76, 598.08, 446), (598.08, 609.84, 558), (609.84, 615.20, 433), (615.20, 622.32, 580), (622.32, 644.52, 496), (644.52, 659.70, 626)]
L25 = [
 (481.96, "Payg'ambarimiz sollallohu alayhi vasallam"),
 (484.74, "so'z aytdilar,"),
 (486.66, "yoki bir amal qildilar,"),
 (488.62, "yoki sukut saqlab, biror narsaga taqrir berdilar —"),
 (492.90, "bularning hammasi"),
 (494.70, "nima bo'ldi? Payg'ambarimizdan"),
 (497.06, "hadis bo'ldi,"),
 (498.28, "hadis bo'ldi. Buni ko'rib turgan,"),
 (500.36, "buni eshitib turgan, bu holatga guvoh bo'lgan sahobalar Payg'ambarimiz vafotlaridan keyin yoki u zot yo'q joylarda"),
 (509.45, "\"Rasululloh aytar edilar,"),
 (511.30, "qilar edilar,"),
 (512.49, "ko'rgan edim, guvoh bo'lgan edim,"),
 (514.86, "ko'rdilar-u indamadilar\", deb Payg'ambarimizdan bo'lgan bu"),
 (520.84, "so'zni yoki xatti-harakatni"),
 (523.59, "o'zlaridan keyingilarga naql qila boshladilar."),
 (526.95, "Sahobalar"),
 (528.62, "o'z oralarida naql qildilar."),
 (530.44, "Ana undan keyin"),
 (532.01, "tobeinlarga o'tdi, undan keyin tobe' tobeinlarga o'tdi. Yil o'tgan sari,"),
 (538.34, "avlodlar almashgan sari Payg'ambarimizning"),
 (541.93, "bu rivoyatlari, ma'nosi yodlanayotgan hadisi shariflar"),
 (546.54, "og'izdan og'izga, quloqdan quloqqa ko'chib boraverdi. Toki"),
 (551.75, "hijratning"),
 (553.19, "ikkinchi"),
 (554.57, "asriga kelgunga qadar."),
 (557.99, "Hijratning ikkinchi asrida Ibn Shihob Zuhriy"),
 (562.02, "rahimahulloh davrlarida — u kishi tobeinlardan —"),
 (566.73, "ana o'shanda"),
 (568.65, "Payg'ambarimizning hadislari qog'ozlarga tushirila boshladi,"),
 (572.74, "yozila boshladi."),
 (574.02, "Hadis"),
 (575.43, "tadvini,"),
 (576.87, "\"tadvinus sunna\""),
 (579.78, "asri boshlandi."),
 (581.16, "Payg'ambarimiz vafotlaridan keyin boshlangan aslida,"),
 (584.71, "birinchi yuzyillik, ikkinchi yuzyillik"),
 (587.24, "va uchinchi yuzyillikda — uch asr ichida"),
 (591.43, "juda ham avjiga chiqdi, rivojlandi. Imom Buxoriylar,"),
 (596.55, "Imom Muslimlar"),
 (598.15, "va boshqa Abu Dovud, Nasoiy, Termiziy, Ibn Mojalar"),
 (603.34, "va boshqa biz bilgan-bilmagan o'nlab muhaddislar"),
 (607.34, "Payg'ambarimizning hadislarini jamlay boshladilar. Masalan, eng mashhurlari Imom Buxoriy rahimahulloh"),
 (613.86, "bir hadisni eshitsalar, zamondoshlari bo'lgan,"),
 (617.13, "o'zlari bilan bir zamonda yashab turgan bir kishidan"),
 (620.26, "Payg'ambarimizning hadislarini eshitsalar ham, u vaqtdagilar"),
 (624.01, "\"Payg'ambar alayhissalom aytgan ekan\", deb qo'ya qolmas edilar,"),
 (628.58, "balki:"),
 (630.22, "\"Men eshitdim"),
 (632.01, "falonchidan, ustozimdan,"),
 (634.31, "u kishi eshitgan ekanlar o'zlarining ustozlari falonchidan,"),
 (638.54, "u kishi ham eshitgan ekanlar o'zlarining tepalaridagi ustozlari falonchidan\"."),
 (644.90, "To'rtinchimi, beshinchimi — ko'p qatlam bo'lishi ehtimol,"),
 (647.56, "tobeinlarda yoki sahobalarda tugaydi. Sahobiy bo'lsa:"),
 (651.43, "\"U sahobiy eshitgan ekan Payg'ambarimizdan, Payg'ambarimiz aytgan ekanlar, degan ekanlar\","),
 (658.15, "deb rivoyat qilinar edi."),
]
SHORTS.append(mk("25_hadislar_qanday", "Hadislar bizgacha|qanday yetib kelgan?",
   [(R2[0], R2[1], a, b, cx) for a, b, cx in _sh25], L25, end=659.70, small=SMALL_H11))

# ======== Muhammad alayhissalom hayoti, 5-qism (Anasxon Mahmud) ========
SMALL_S5 = "Payg'ambarimiz hayoti · 5-qism"
S100 = ("s_src_100.mp4", 95.945)

# ---- 26: Hiroqil Abu Sufyonni so'roqqa tutdi (src 123.33–296.78) ----
_sh26 = [(123.33, 148.24, 506), (148.24, 162.44, 761), (162.44, 189.32, 515), (189.32, 192.84, 699), (192.84, 195.12, 501),
         (195.12, 196.56, 694), (196.56, 262.24, 501), (262.24, 274.88, 659), (274.88, 296.78, 497)]
L26 = [
 (123.37, "Bu maktub unga yetib borgan paytda"),
 (125.83, "shunday deydi:"),
 (127.30, "\"Bu payg'ambarlik da'vo qilayotgan insonga eng yaqin —"),
 (131.59, "nasab jihatidan yoki qarindoshlikdan eng yaqin kim bor?"),
 (135.05, "Kelgan arablarning ichida birortasi bormi?\" deydi."),
 (137.96, "Ular Abu Sufyonga ishora qilishadi. Abu Sufyon: \"Men\", deydi. Va"),
 (142.60, "o'zi bilan birga"),
 (143.82, "bir qancha mushriklar bilan Qaysarning"),
 (146.44, "huzuriga, qabuliga kirishadi. Qaysar juda ham aqlli inson bo'lgan."),
 (151.50, None),
 (155.69, "Abu Sufyonni oldiga qo'yadi, qolgan arablarni uning orqasiga qo'yadi."),
 (160.14, "Tarjimon orqali gaplashib, aytadiki: \"Men bu odamdan o'sha payg'ambar haqida so'ramoqchiman."),
 (165.93, "Agar mabodo yolg'on gapirsa, orqadagilar"),
 (169.06, "menga ishora qilib qo'ysin yoki 'yolg'on gapiryapti' desin\","),
 (173.06, "deb uni oldinga qo'yadi."),
 (175.14, "Abu Sufyon shunda go'yoki tuzoqqa tushib qolgandek bo'ladi — yolg'on gapira olmaydi."),
 (181.22, "Yolg'onchi degan nom yopishib qoladi unga,"),
 (183.37, "qo'yishi mumkin va bo'lib ham"),
 (185.77, "qavmining oldida yolg'on gapirish — o'lim bilan barobar narsa bu, agar yolg'oni bilinib qolsa."),
 (191.43, "Xullas, ajoyib suhbat o'tadi. Hiroqil so'raydi. Birinchi so'ragan savoli: \"Oralaringizda uning nasabi qanday —"),
 (198.66, "ya'ni o'sha Muhammad"),
 (200.36, "degan insonning?\""),
 (201.51, "Abu Sufyon javob beradi: \"U bizda juda ham nasl-nasabli"),
 (210.89, "inson."),
 (211.82, "Nasl-nasabi tayin,"),
 (213.90, "ulug' nasab egasi,"),
 (215.69, "asilzodalardan.\""),
 (218.25, "\"Undan avval sizlardan biron kishi u aytayotgan payg'ambarlikni da'vo qilib chiqqanmi?\" —"),
 (223.98, "Hiroqil so'rayapti."),
 (226.25, "Abu Sufyon: \"Yo'q\", dedi."),
 (228.01, "\"Ajdodlaridan birortasi podshoh o'tganmi?\""),
 (231.66, "Abu Sufyon: \"Yo'q\", dedi."),
 (233.42, "\"Unga sharafli insonlar ergashyaptimi yoki zaif insonlarmi?\""),
 (238.76, "Abu Sufyon aytadi: \"Albatta, zaif insonlar unga ergashyapti.\""),
 (243.40, "\"Ular ko'payyaptimi yoki ozayib ketyaptimi?\""),
 (247.40, "\"Albatta, ko'payib ketyapti.\""),
 (250.92, "Xo'p."),
 (251.75, "\"O'sha"),
 (252.68, "Muhammadga ergashgan zaif insonlardan birortasi"),
 (256.10, "dinini yoqtirmasdan, dinidan qaytib ketganlar bo'ldimi — murtad bo'lganlar?\""),
 (261.22, "Abu Sufyon: \"Yo'q\", dedi. \"Sizlar u bu so'zlarini aytishdan oldin, payg'ambarlikni"),
 (267.14, "da'vo qilishdan oldin"),
 (268.87, "biror marta yolg'on gapirganini ushlaganmisizlar, yolg'onchiligini ko'rganmisizlar?\""),
 (274.98, "Abu Sufyon: \"Yo'q\", dedi. \"Ahd bersa, xiyonat qiladimi?\" Abu Sufyon aytdi: \"Yo'q, hozirgacha xiyonat qilmadi."),
 (284.17, "Lekin biz bilan uning orasida hozir sulh tuzilgan."),
 (287.88, "Xiyonat qiladimi, yo'qmi — bilmayman endi.\""),
 (290.06, "Abu Sufyon keyin aytadi:"),
 (291.88, "\"Bundan boshqa narsa qo'sha olmadim\", dedi."),
]
SHORTS.append(mk("26_hiroqil_savollari", "Hiroqil Abu Sufyonni|so'roqqa tutdi",
   [(S100[0], S100[1], a, b, cx) for a, b, cx in _sh26], L26, end=296.78, small=SMALL_S5))

# ---- 27: Oyog'im turgan joyni ham egallaydi — Hiroqilning xulosasi (src 335.15–489.35) ----
_sh27 = [(335.15, 353.60, 494), (353.60, 358.88, 663), (358.88, 381.04, 489), (381.04, 391.96, 635), (391.96, 393.08, 514),
         (393.08, 400.08, 653), (400.08, 461.72, 503), (461.72, 474.20, 626), (474.20, 489.35, 498)]
L27 = [
 (335.20, "Hiroqil aytdi"),
 (337.78, "tarjimon orqali:"),
 (339.31, "\"Men sendan nasabi haqida so'radim."),
 (341.97, "U asilzodalardan, ulug' nasab egasi ekan."),
 (345.26, "Payg'ambarlar"),
 (346.48, "o'z qavmlarining asl nasabidan jo'natiladi."),
 (351.50, "Payg'ambar o'z qavmining naslidan bo'ladi\", dedi. \"Oralaringizda bundan oldin payg'ambarlikni da'vo qilgan bo'ldimi, desam, 'yo'q' deding. Agar bo'lganda edi, o'zidan oldingi o'sha"),
 (362.29, "payg'ambarni, payg'ambarligini taqlid qilib, u ham da'vo qilib chiqyapti, der edim."),
 (368.75, "Ajdodida podshoh bo'lganmi desam, 'yo'q' deding."),
 (370.80, "Agar podshoh o'tgan bo'lganda,"),
 (372.94, None),
 (376.98, "ajdodlarining mulkini talab qilib chiqqan, der edim. Lekin unday emas ekan. 'Biror marta yolg'on gapirganmi?' desam, 'yo'q' deding."),
 (385.58, "Demak, u"),
 (386.96, "odamlarga yolg'on gapirmagan ekan, qanday qilib Allohga yolg'on gapirsin, qanday qilib yolg'ondan 'men payg'ambarman' desin? 'Unga zaif insonlar ergashyaptimi yoki sharaflilar?'"),
 (402.13, "Payg'ambarlarga ergashgan kishilar doim zaif insonlar bo'ladilar."),
 (406.67, None),
 (411.22, "'Ular ko'payyaptimi yoki ozayyaptimi?' desam, 'ko'payyapti' deding."),
 (415.15, "Iymon ishi to kamoliga yetgunga qadar"),
 (417.97, "mana shunday bo'lib boraveradi,"),
 (419.95, "hech qachon orqaga ketmaydi."),
 (421.97, "'Ulardan birortasi dinga kirgandan keyin"),
 (424.43, "murtad bo'lib dindan qaytyaptimi?' desam, 'yo'q' deding."),
 (427.50, None),
 (428.85, "Iymon"),
 (430.19, "qalblarga"),
 (431.34, "aralashgan paytda"),
 (433.10, "hech qachon inson dinidan qaytmaydi."),
 (435.15, None),
 (436.05, "Iymon tiniqligi qalblarga aralashganda ana shunday bo'ladi\", dedi."),
 (441.36, "\"'Xiyonat qiladimi?' desam, 'yo'q' deding. Mana shunday, payg'ambarlar hech qachon xiyonat qilmaydilar."),
 (447.76, "'Ular nimalarga buyuryapti?' desam, sen mana shu so'zlarni yaxshi aytding."),
 (453.42, "Agar aytayotgan so'zlaring haq bo'lsa,"),
 (456.21, "yaqin orada"),
 (458.26, "mana shu oyoqlarim turgan joyni ham egallaydi. Aytgan narsalaring hammasi rost bo'lsa,"),
 (464.37, "u haqiqatan payg'ambar ekan,"),
 (466.45, "men turgan joylarni ham egallab oladi."),
 (470.06, "Men uning chiqishini bilardim, lekin sizlardan chiqadi deb o'ylamagan edim\", dedi."),
 (475.60, None),
 (477.65, "\"Agar uning huzuriga yeta olishimni bilsam, albatta u bilan uchrashgan bo'lardim."),
 (482.13, "Uning huzurida bo'lsam,"),
 (485.36, "uning oyoqlarini"),
 (486.96, "qo'llarim bilan yuvib qo'ygan bo'lardim\", deyapti."),
]
SHORTS.append(mk("27_hiroqil_xulosasi", "Oyog'im turgan joyni|ham egallaydi",
   [(S100[0], S100[1], a, b, cx) for a, b, cx in _sh27], L27, end=489.35, small=SMALL_S5))

# ---- 28: Shishadan bo'lgan uyda yashagan (src 809.08–899.15) ----
S795 = ("s_src_795.mp4", 791.94)
_sh28 = [(809.08, 884.36, 732), (884.36, 899.15, 549)]
L28 = [
 (809.18, "Bir ustozning darslarini eshitib turgan edim."),
 (812.70, None),
 (815.46, "Aytar edilar: \"Siyrat darsligi"),
 (818.53, None),
 (819.87, "bo'lib o'tgan voqea-hodisalarni shunchaki ma'lumot uchun — raqamlar: mana shuncha odam,"),
 (824.77, "Quraysh qancha, mana shuncha odam jang qilgan, mana shuncha odam shahid bo'lgan —"),
 (828.38, "faqat mana shu raqamlardan iborat bo'ladigan dars bo'lmasligi kerak."),
 (834.05, None),
 (835.26, "Siyrat — biz Payg'ambar alayhissalom bilan birga yashashimiz kerak,"),
 (839.65, "u zotdan ibrat olishimiz kerak.\""),
 (842.08, "Payg'ambarimizning siyratlari, yurish-turishlari"),
 (844.93, "haqida hatto"),
 (847.07, "musulmon bo'lmagan mutaxassislar, muarrixlar, tarixchilar aytganki:"),
 (853.09, "\"Muhammad shishadan bo'lgan uyda yashagan."),
 (856.35, "Hammasi"),
 (857.76, "ko'rinib turadi."),
 (858.98, "Uyida nima qiladi — hammasi bilinib, ko'rinib turadi.\""),
 (862.18, "Sahobalar kirib,"),
 (863.33, "hatto Oisha onamizdan so'rashgan:"),
 (865.57, "\"Onajon — ya'ni Ummul mo'minin —"),
 (868.58, "Payg'ambar alayhissalom uyda nima bilan mashg'ul edilar?"),
 (871.33, "Nima ishlari bor edi, uyda nima qilardilar?\""),
 (873.79, "\"Mana bunday ishlar qilardilar, ana bunday ishlar qilardilar.\""),
 (876.48, "Hatto oilaviy hayotlarining nozik tafsilotlarigacha rivoyat qilingan."),
 (881.41, "Shu darajada shaffof, ochiq qo'yilgan hammasi."),
 (884.51, "Qanday bir buyuk insonni ko'rmang, albatta uning hayotida"),
 (887.94, "qora sandiq bo'ladi,"),
 (889.66, "qora sandiq bo'ladi —"),
 (892.03, "yashirin"),
 (893.57, "g'iybatlar, gaplar, holatlar. Lekin Rasululloh sollallohu alayhi vasallam hayotlarida bunday"),
 (898.11, "qora sandiq yo'q."),
]
SHORTS.append(mk("28_shisha_uy", "Shishadan bo'lgan|uyda yashagan",
   [(S795[0], S795[1], a, b, cx) for a, b, cx in _sh28], L28, end=899.15, small=SMALL_S5))

# ---- 29: Otdan tez yugurgan sahoba — G'oba g'azoti (src 918.82–1041.40) ----
_sh29 = [(918.82, 939.56, 525), (939.56, 943.36, 761), (943.36, 947.56, 536), (947.56, 948.68, 742), (948.68, 952.28, 548),
         (952.28, 957.56, 728), (957.56, 972.68, 538), (972.68, 984.36, 719), (984.36, 1004.28, 516), (1004.28, 1010.64, 769), (1010.64, 1041.40, 541)]
L29 = [
 (918.90, "G'oba g'azoti. Rasululloh sollallohu alayhi vasallamning,"),
 (922.03, "musulmonlarning tuyalari boqiladigan bir joyga —"),
 (925.84, "g'oba degan joy. G'oba o'zbek tilida"),
 (929.42, "chakalakzor, o'rmon degani."),
 (931.86, "Qirdagi o'rmonlarga o'xshagan baland-baland archa daraxtlar emas, balki butazor o'rmon bo'ladi."),
 (938.93, "Xullas, mana shu G'oba"),
 (941.78, "degan joyda, Uhud etagida musulmonlarning tuyalarini boqib yuradigan cho'pon bor edi. Musulmonlarning"),
 (949.94, "qo'ylarini, tuyalarini boqar edi. Bir qabiladan odamlar — bosqinchilar kelib,"),
 (955.06, "badaviylar kelib,"),
 (956.62, "cho'ponni o'ldirib, tuyalarini olib ketishdi."),
 (959.57, "Bunda Salama ibn Akva degan sahoba bor edilar."),
 (963.31, "Salama ibn Akva —"),
 (967.12, "yugurdak sahoba."),
 (969.07, "Juda ham tez yugurar edilar bu kishi."),
 (970.93, "Salama ibn Akva otdan tez yugurardilar. Bu xabarni bilishlari bilan darhol Madina tomonga chopib borib,"),
 (976.85, "\"Vasabohah!\" deb baqiradilar. \"Vasabohah\" degani —"),
 (980.30, "ogohlantirish,"),
 (981.65, "\"ogoh bo'linglar\" degan baqiriq bo'ladi. Bu baqiriq Payg'ambar alayhissalomga yetib bordi va Payg'ambar alayhissalom bir qancha sahobalar bilan"),
 (990.54, "yo'lga chiqdilar. Bir falokat"),
 (992.91, "bo'lganining xabari bo'ladi-da bu."),
 (994.93, "Salama ibn Akva esa qaytib yana yugurib kelib,"),
 (997.84, "bosqinchilarning orqasidan — ular otlarda, tuyalarda haydab qochib ketishyapti —"),
 (1002.38, "orqalaridan borib, ularni ushlab turadilar. Ya'ni o'q otadilar, ularni o'ldiradilar, daraxtning orqasiga yashirinib oladilar, yana chiqib, yana o'q otadilar. Xullas,"),
 (1011.92, "Payg'ambar alayhissalom o'zlari bilan birga bo'lgan bir qancha sahobalar bilan yetib kelgunlariga qadar"),
 (1017.17, "ularni ushlab turadilar va ular"),
 (1018.99, "o'g'irlagan tuyalarini ham tashlab, qurol-aslahalarini ham tashlab qochib ketishadi."),
 (1023.70, "Bir-ikkitasi o'lgan bo'ladi, qolgani qochib ketadi shunday qilib."),
 (1027.22, "Bunga o'sha G'oba g'azoti"),
 (1030.00, "deb nom berilgan."),
 (1031.66, "Juda mashhur, o'sha"),
 (1032.75, "Salama ibn Akva"),
 (1034.38, "unda ajoyib jasorat ko'rsatganlar."),
 (1037.20, "Yugurdak sahoba —"),
 (1039.06, "otliq kelsa ham, otdan tez yuguradigan zot edilar."),
]
SHORTS.append(mk("29_salama_ibn_akva", "Otdan ham tez|yugurgan sahoba",
   [(S795[0], S795[1], a, b, cx) for a, b, cx in _sh29], L29, end=1041.40, small=SMALL_S5))
