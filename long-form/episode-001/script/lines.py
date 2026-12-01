"""Kapihan ni Bruno, Episode 1: "Kape, Utang, at ₱170K" (16:9 podcast, long-form).
The source of truth for the dialogue. Running this writes:
  ../audio/dialogue/bp01-dialogue-queue.json   (for studio/tools/make_temp_voices.py)
  ./script.md                                  (the readable script)

Facts were checked on 2026-12-01. Sources are in ../../podcast-topics_2026-12.md and ../title-and-description.md.
Rules for the podcast: real names are OK, as the news reports them; non-partisan (no endorsing, no attacking);
present the proposal, the response and what experts say. Nanay is text-only (on-screen phone).
"""
import json, pathlib

HERE = pathlib.Path(__file__).resolve().parent
B, O, V, K = "bruno", "oscar", "vince", "kevin"

SCENES = [
    ("Kapihan ni Bruno", [
        (B, "Ako si Bruno. 9-to-5… at may kape pa ako."),
        (B, "At ito ang Kapihan ni Bruno. Ang podcast ng apat na magkakaibigan, tungkol sa balita ng bayan."),
        (K, "Kevin here! Head of Staplers… at ngayon, Head of Microphones!"),
        (O, "Oscar! Ang may chichirya. Present!"),
        (V, "Vince. Ako ang magfa-fact-check sa inyong tatlo."),
        (O, "Grabe ka, Vince. Wala pa nga kaming sinasabi."),
        (V, "Kaya nga. Maaga akong naghahanda."),
        (B, "Paalala lang. Hindi kami eksperto. Magkakaibigan lang kaming nagkukuwentuhan."),
        (V, "Pero lahat ng facts ngayon, may source. Nasa description ang mga link."),
        (B, "At wala kaming kinakampihan. Ang kinakampihan lang namin… ang kape."),
        (K, "So ano'ng topic natin ngayon, Bruno?"),
        (B, "Dalawa. Ang kape ko… at ang utang ng bansa."),
    ]),
    ("Bubuwisan ang kape?!", [
        (O, "Pare, narinig ko sa jeep. Magkaka-tax na raw ang kape!"),
        (B, "Oscar. Huwag mong biruin ang kape ko."),
        (O, "Totoo! Sabi ng katabi ko. Sabi raw ng pinsan niya."),
        (V, "Okay, i-fact-check natin. Noong November 25, may hearing sa House Committee on Ways and Means."),
        (V, "Ang pinag-uusapan, dagdag na excise tax sa alak. Hindi sa kape."),
        (K, "Eh paano napunta sa kape?!"),
        (V, "Si Olivia Limpe-Aw ng Distilled Spirits Association of the Philippines, grupo ng mga gumagawa ng alak, ang nag-suggest."),
        (V, "Ang argumento niya, lumilipat na raw ang mga kabataan mula sa alak papunta sa kape."),
        (O, "Ay, totoo 'yan. Ako, dati inuman tuwing Biyernes. Ngayon, milk tea na."),
        (V, "Milk tea 'yon, Oscar. Hindi kape."),
        (O, "May kape 'yung isa! 'Yung coffee jelly!"),
        (B, "Pwede na."),
    ]),
    ("Ang reaksyon", [
        (K, "So ano, tuloy ba? Kailangan ko na bang mag-stock?!"),
        (V, "Hindi. Mabilis itong na-reject. Si Representative Miro Quimbo, ang chair ng ways and means, sabi niya, patay na ang coffee tax. Dead for good."),
        (O, "Dead for good. Parang 'yung halaman ko sa bahay."),
        (V, "Si Senator Ping Lacson naman, tinawag itong anti-poor."),
        (V, "Ang punto niya, maraming Pilipino, lalo na sa probinsya, kape at pandesal lang ang almusal."),
        (B, "Totoo. Kape at pandesal. Minsan kape lang. Minsan, kape at pag-asa."),
        (V, "Pati ang Malacañang, sa pamamagitan ni Secretary Joey Salceda ng Presidential Legislative Liaison Office, tutol sa pagbubuwis sa kape mismo."),
        (K, "Ayun! Panalo ang kape! Panalo tayo!"),
        (V, "Teka. Sabi ko, kape mismo. May pero."),
        (B, "Ayoko ng pero. Ang pero, laging may kasunod na problema."),
    ]),
    ("Pero teka: ang 3-in-1", [
        (V, "May mga panukalang batas na naka-file mula pa noong Setyembre. Excise tax sa 3-in-1 coffee, dahil sa asukal nito."),
        (K, "'Yung 3-in-1?! 'Yan ang buhay ko!"),
        (O, "'Yan din ang almusal, tanghalian, at merienda ko."),
        (V, "Sa ngayon, ang ground coffee at instant coffee, hindi sakop ng tax sa matatamis na inumin. Ang tinitingnan, ang asukal sa 3-in-1."),
        (V, "Si Secretary Salceda, nag-propose ng tatlong taong transition, para may panahon ang mga kompanya na bawasan ang asukal."),
        (B, "So hindi pa final?"),
        (V, "Hindi pa. Wala pang final na rate. Pinag-aaralan pa."),
        (B, "Okay. Nakahinga ako. Pero kalahati lang."),
        (B, "Teka, nag-text si Nanay. Nag-stock na raw siya ng tatlong kahon ng 3-in-1."),
        (O, "Fake news ang nakarating kay Nanay!"),
        (B, "Hindi fake news. Half news. Mas delikado 'yon."),
        (K, "So ano'ng summary, Vince?"),
        (V, "Ang tax sa kape mismo, patay na. Ang tax sa asukal ng 3-in-1, buhay pa at pinag-aaralan pa."),
        (B, "Pwede na. Pero babantayan ko 'yan."),
    ]),
    ("₱170K bawat isa?", [
        (K, "Next topic! At ito, mas mabigat. Literal na mabigat sa bulsa."),
        (O, "Pare, nakita ko sa Facebook. May utang daw ako sa gobyerno na ₱170,000!"),
        (B, "Oscar, wala ka ngang pambayad sa chichirya."),
        (O, "Kaya nga ako kinakabahan!"),
        (V, "Fact-check ulit. Noong November 23, habang dine-debate ang 2027 budget sa Senado, may suggestion si Senator Alan Peter Cayetano."),
        (V, "Ang idea niya, bigyan ng option ang mga Pilipinong gustong tumulong, na mag-ambag para mabawasan ang utang ng bansa."),
        (V, "Ang utang ng bansa, record high. ₱19.66 trilyon, as of September, ayon sa Bureau of the Treasury."),
        (V, "Hinati niya sa mga 115 milyong Pilipino. Lumabas, mga ₱170,598 bawat isa."),
        (K, "₱170,000?! Kahit ibenta ko lahat ng stapler ko, hindi aabot!"),
        (B, "Ilan ba ang stapler mo, Kevin?"),
        (K, "Labing-apat."),
        (B, "Pwede na… hindi."),
        (V, "Pero linawin natin. Voluntary 'yon. Option lang, hindi sapilitan."),
        (V, "Sabi niya, puwedeng magsimula sa mga mayayamang negosyante. At binanggit niya ang South Korea."),
        (O, "Bakit, may utang din sa akin ang South Korea?"),
        (V, "Noong Asian financial crisis, nag-donate ang mga taga-South Korea ng sarili nilang ginto para tulungan ang bansa nila."),
        (V, "Sabi rin ni Senator Cayetano, kailangan ng assurance na maayos ang paggamit ng budget at ng mga inuutang."),
    ]),
    ("Ang reaksyon sa ambagan", [
        (K, "So ano'ng sabi ng iba?"),
        (V, "Ang Palasyo, sa pamamagitan ni Press Officer Claire Castro, hinamon si Senator Cayetano na siya ang maunang mag-ambag."),
        (O, "Ay. Ikaw muna. Parang ambagan sa birthday ng boss."),
        (B, "Lagi namang may ikaw muna sa ambagan."),
        (V, "Sabi rin niya, mahirap itong ipasa kung gagawing mandatory. Pero puwedeng mag-file ng bill si Senator Cayetano."),
        (V, "Si Senator JV Ejercito, ang chair ng Senate finance committee, sabi niya, wala pang mekanismo para dito."),
        (V, "At ang best contribution daw natin ngayon, magbayad ng tamang buwis."),
        (K, "Eh 'di nagko-contribute na pala ako! Kada sweldo! Hindi nga ako tinatanong!"),
        (B, "Withholding tax. Ang ambagan na hindi ka tinanong."),
        (V, "May mga analyst din, gaya ni Ederson Tapia ng University of Makati. Sa laki raw ng utang, kailangan ng structural na solusyon, hindi donasyon."),
    ]),
    ("May utang ba talaga ako?", [
        (O, "So, Vince… may utang ba talaga ako na ₱170,000?"),
        (V, "Wala. Ang ₱170,000, average lang. Utang ng bansa, hinati sa lahat ng tao. Hindi 'yan bill na ipapadala sa'yo."),
        (O, "Hay, salamat. Babalik na ako sa chichirya ko."),
        (V, "Ang utang ng gobyerno, binabayaran mula sa kita ng gobyerno. At karamihan ng kita, galing sa buwis."),
        (B, "So sa buwis pa rin pala babalik."),
        (V, "Oo. Kaya ang mahalaga, kung saan napupunta ang buwis at ang inuutang. Doon dapat nakatingin ang lahat."),
        (K, "Para sa mga proyekto, 'di ba? Kalsada, ospital, eskwela…"),
        (V, "Tama. Kaya mahalaga ang budget hearings. Taon-taon 'yan pinag-uusapan sa Kongreso."),
        (B, "Parang nagpapautang ka sa kaibigan. Okay lang… basta alam mo kung saan napunta."),
        (O, "Kaya hindi na ako nagpapautang kay Kevin."),
        (K, "Hoy! Babayaran ko 'yung singkwenta!"),
    ]),
    ("Ang natutunan natin", [
        (B, "Okay. Bago tayo matapos. Ano'ng natutunan natin ngayong linggo?"),
        (K, "Isa! Ang kape mismo, hindi bubuwisan. Panalo!"),
        (O, "Dalawa. Ang 3-in-1… abangan pa."),
        (V, "Tatlo. Ang ₱170,000, average lang, at suggestion pa lang. Wala pang batas, wala pang mekanismo."),
        (B, "At apat. Bago mag-share, alamin muna ang buong balita. Huwag maging katabi ni Oscar sa jeep."),
        (O, "Grabe ka, Bruno. Pero… fair."),
        (V, "Hindi rin namin sinasabi kung sino ang tama. Kayo ang humusga. Basahin ang mga source sa description."),
        (B, "Ikaw, kung voluntary, mag-aambag ka ba? I-comment mo sa baba."),
        (K, "At kung may tanong kayo, sasagutin namin sa susunod na episode!"),
        (B, "Ako si Bruno. Ito ang Kapihan ni Bruno. If you know, you know."),
    ]),
]

# How the Filipino neural voice should read numbers and symbols (audio only; subtitles keep the text).
SAY = [
    ("₱170,598", "isandaan at pitumpung libo, limandaan at siyamnapu't walong piso"),
    ("₱170,000", "isandaan at pitumpung libong piso"),
    ("₱19.66 trilyon", "labing-siyam punto anim anim na trilyong piso"),
    ("115 milyong", "isandaan at labinlimang milyong"),
    ("November 25", "November twenty-five"), ("November 23", "November twenty-three"),
    ("2027", "twenty twenty-seven"), ("3-in-1", "three-in-one"), ("9-to-5", "nine-to-five"),
]


def say(text):
    for a, b in SAY:
        text = text.replace(a, b)
    return text


def main():
    lines, md = [], ["# Kapihan ni Bruno, Episode 1: Kape, Utang, at ₱170K", "",
                     "16:9 podcast, 1920x1080, about 7 minutes. Bruno (host), Kevin, Oscar (hearsay), Vince (fact-checker).",
                     "Facts checked 2026-12-01. Non-partisan: the proposal, the responses, what experts say.", ""]
    for s, (title, ls) in enumerate(SCENES, 1):
        md += [f"## {s}. {title}", ""]
        for n, (who, text) in enumerate(ls, 1):
            lid = f"bp01_scene{s:02d}_line{n:02d}"
            l = {"id": lid, "scene_id": s, "scene_title": title, "character": who, "text": text,
                 "start_sec": 0, "end_sec": 0, "filename": f"{lid}_{who}.wav"}
            if say(text) != text:
                l["say_neural"] = say(text)
            lines.append(l)
            md.append(f"**{who.upper()}:** {text}  ")
        md.append("")
    q = {"project": "Ang Buhay ni Bruno", "series": "Kapihan ni Bruno", "season": 0, "episode": 1, "title": "Kape, Utang, at ₱170K",
         "format": "16:9", "resolution": "1920x1080", "fps": 30, "lines": lines}
    out = HERE.parent / "audio" / "dialogue"; out.mkdir(parents=True, exist_ok=True)
    json.dump(q, open(out / "bp01-dialogue-queue.json", "w", encoding="utf-8"), indent=2, ensure_ascii=False)
    (HERE / "script.md").write_text("\n".join(md), encoding="utf-8")
    words = sum(len(l["text"].split()) for l in lines)
    print(len(lines), "lines,", words, "words")


if __name__ == "__main__":
    main()
