"""Kapihan ni Bruno, Episode 3: "Saan Napunta ang Buwis?" (16:9 podcast, flood control). Source of truth for the dialogue.
Facts checked 2026-12-01 (sources in ../title-and-description.md). Every case is pending: the accused are "inaakusahan",
not guilty; bail is not acquittal. Real names are used as the news reports them, with no side taken.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "kit"))
from podcast_lines import write

B, O, V, K = "bruno", "oscar", "vince", "kevin"
SCENES = [
    ("Kapihan ni Bruno", [
        (B, "Ako si Bruno. 9-to-5… at may kape pa ako."),
        (B, "Ito ang Kapihan ni Bruno, Episode 3. At ngayon, medyo seryosong usapan."),
        (K, "Kevin here! Head of Staplers. Ngayon, naka-seryoso mode."),
        (O, "Oscar. Wala akong chichirya ngayon. Seryoso nga."),
        (V, "Vince. At dahil may mga kasong nasa korte, paalala muna."),
        (V, "Lahat ng babanggitin namin ay inaakusahan pa lang. Hindi pa napapatunayan. May karapatan ang lahat na ipagtanggol ang sarili."),
        (B, "Wala kaming kinakampihan. Ang kinakampihan lang namin, ang katotohanan. At ang kape."),
        (K, "Ano'ng topic?"),
        (B, "Ang flood control. Ang buwis natin… at kung saan ito napunta."),
    ]),
    ("Paano nagsimula?", [
        (O, "Pare, ang alam ko lang, binaha kami. Tapos may flood control project pala sa amin. Nasaan 'yon?"),
        (V, "'Yan mismo ang tanong ng marami. Sa SONA ng Pangulo noong July 2025, sinabi niya na maraming flood control project ang palpak, o gumuho."),
        (V, "Noong August 2025, inilunsad ang Sumbong sa Pangulo website, para mag-report ang publiko ng mga sira o kahina-hinalang proyekto."),
        (V, "Sa wala pang isang buwan, mahigit labing-anim na libong reklamo ang dumating."),
        (K, "Labing-anim na libo! Ang daming nabaha… at nainis."),
        (V, "Lumabas din na labinlimang contractor ang nakakuha ng malaking bahagi ng mga flood control project."),
        (B, "Labinlima. Parang raffle sa Christmas party. Labinlima ang may premyo. Lahat ng iba, consolation."),
        (V, "Tapos ang mga ghost project. Mga proyektong binayaran, pero ayon sa mga reklamo at imbestigasyon, hindi naman talaga ginawa."),
        (O, "Ghost project. Parang ghosting. Binayaran mo, tapos naglaho."),
    ]),
    ("Gaano kalaki?", [
        (K, "Magkano ba ang pinag-uusapan dito?"),
        (V, "Ayon kay Senator Ping Lacson, na nanguna sa imbestigasyon ng Senado, mga ₱180 bilyon para sa flood control ang posibleng nawala sa ghost projects mula 2016."),
        (B, "₱180 bilyon. Ilang kape 'yan?"),
        (V, "Kung ₱20 ang isang tasa… siyam na bilyong tasa ng kape."),
        (O, "Siyam na bilyon! Hindi nga ako makatulog sa isang tasa lang!"),
        (K, "At may malaking protesta pa noon, 'di ba?"),
        (V, "Oo. Noong September 2025, nagkaroon ng malaking protesta laban sa korapsyon, ang Trillion Peso March."),
        (B, "Galit ang tao. At naiintindihan ko. Kasi sa sweldo ko, kaltas agad ang buwis. Walang palusot."),
    ]),
    ("Nasaan na ang mga kaso?", [
        (K, "Okay, Vince. Ang tanong ng bayan: may nakulong na ba?"),
        (V, "Ayon kay Ombudsman Jesus Crispin Remulla, ngayong November, 79 na kaso na ang naisampa. 75 sa Sandiganbayan, at 4 sa mga Regional Trial Court."),
        (O, "Ano ang Sandiganbayan? Parang pangalan ng bayan."),
        (V, "Ang Sandiganbayan ang espesyal na korte para sa mga kaso ng korapsyon ng mga opisyal ng gobyerno."),
        (V, "Noong June 2026, sumuko si Senator Jinggoy Estrada, matapos maglabas ng warrant ang Sandiganbayan sa kasong plunder na walang piyansa."),
        (V, "Si dating House Speaker Martin Romualdez, may kasong plunder din. Humihingi siya ng piyansa, at may hearing pa sa December 4."),
        (V, "At si dating Senator Bong Revilla, pinayagang magpiyansa ng Sandiganbayan noong July, sa malversation case tungkol sa ₱92.8 milyong proyekto sa Pandi, Bulacan."),
        (V, "Noong huling linggo ng November, pinagtibay ng korte ang piyansa niya. Itinatanggi ni Revilla ang mga paratang."),
        (K, "Teka! Nakapagpiyansa? Ibig sabihin, inosente na siya?"),
    ]),
    ("Piyansa, hindi hatol", [
        (V, "Hindi. Ang piyansa, pansamantalang paglaya habang tuloy ang kaso. Hindi ito desisyon kung guilty o hindi."),
        (V, "Sa kaso ni Revilla, sinabi mismo ng korte na tungkol lang sa piyansa ang desisyon. Tuloy pa rin ang paglilitis."),
        (V, "Kahit sa mabigat na kaso, puwedeng payagan ang piyansa kung hindi napatunayan ng prosekusyon na malakas ang ebidensya. 'Yan ang naging basehan sa kanya."),
        (O, "So hindi pa tapos."),
        (V, "Malayo pa. At hindi rin ibig sabihin na guilty ang lahat ng kinasuhan. Ang korte ang magpapasya."),
        (B, "Parang performance review. Hindi pa tapos ang evaluation. Huwag munang mag-celebrate. At huwag munang umiyak."),
        (K, "Ano ba ang pagkakaiba ng plunder, malversation, at graft? Ang dami!"),
        (V, "Sa simpleng paliwanag. Ang malversation, maling paggamit ng pondo ng gobyerno ng opisyal na may hawak nito."),
        (V, "Ang plunder, pagkamal ng ₱50 milyon pataas sa pamamagitan ng sunod-sunod na krimen. Ang graft, korapsyon sa mga transaksyon ng gobyerno."),
        (O, "Ang naintindihan ko lang, ₱50 milyon. Malaki 'yon."),
        (B, "Pwede na."),
    ]),
    ("Ang mga tanong ng bayan", [
        (K, "Pero bakit ang tagal? Isang taon na!"),
        (V, "Matagal talaga ang mga kaso ng korapsyon. Kailangan ng ebidensya, testigo, at dokumento. Ayon sa Ombudsman, ilang buwan binuo ang mga kaso."),
        (O, "May nagsasabi raw, maliliit na isda lang ang hinuhuli."),
        (V, "May mga kritikong nagsasabi niyan. Itinanggi naman ito ng Malacañang. At sa ngayon, may mga dating senador at dating Speaker nang kinasuhan."),
        (V, "May puna rin na hindi na itutuloy ng House ang sarili nitong imbestigasyon, dahil may mga miyembro nitong nadamay."),
        (B, "Kaya tayong mga ordinaryong tao, bantayan natin. Hindi lang sa balita. Pati sa sariling barangay."),
    ]),
    ("Ano'ng magagawa natin?", [
        (K, "E ano ba ang magagawa natin? Empleyado lang tayo."),
        (V, "Una, alamin ang mga proyekto sa lugar ninyo. Puwedeng i-check ang mga flood control project na nai-report sa Sumbong sa Pangulo."),
        (V, "Pangalawa, mag-report kung may proyektong sira o hindi tapos. Gamitin ang tamang channel."),
        (O, "Pangatlo! Huwag mag-share ng tsismis. Kahit galing pa sa katabi ko sa jeep."),
        (B, "Wow, Oscar. May character development ka."),
        (V, "At pang-apat. Bantayan ang budget. Kada taon, pinag-uusapan sa Kongreso kung saan mapupunta ang pera natin."),
        (K, "Tulad ng sinabi natin sa Episode 1!"),
        (B, "Lahat konektado. Kape, utang, sweldo, buwis. Isang malaking kuwento."),
    ]),
    ("Ang natutunan natin", [
        (B, "Okay, recap. Ano'ng natutunan natin?"),
        (K, "Isa! 79 na kaso na ang naisampa ng Ombudsman, as of November."),
        (O, "Dalawa! Ang piyansa, hindi ibig sabihing inosente. Hindi rin ibig sabihing guilty."),
        (V, "Tatlo. Nasa korte pa ang mga kaso. Ang korte ang magpapasya."),
        (B, "At apat. Bantayan ang mga proyekto sa lugar mo. Buwis mo 'yan."),
        (V, "Lahat ng nabanggit, inaakusahan pa lang. Basahin ang mga source sa description."),
        (B, "Ikaw, may flood control project ba sa lugar ninyo? Tapos ba? I-comment mo sa baba."),
        (K, "Salamat sa pakikinig! Hanggang sa susunod na kwentuhan!"),
        (B, "Ako si Bruno. Ito ang Kapihan ni Bruno. If you know, you know."),
    ]),
]

if __name__ == "__main__":
    write(HERE, "bp03", 3, "Saan Napunta ang Buwis?",
          ["16:9 podcast, 1920x1080. Bruno (host), Kevin, Oscar, Vince (fact-checker).",
           "Facts checked 2026-12-01. All cases pending; the accused are presumed innocent. Non-partisan."], SCENES)
