"""Kapihan ni Bruno, Episode 5: "Trabaho Ba o Bitag?" (16:9 podcast, fake abroad job offers that lead to military recruitment). Source of truth for the dialogue.
Facts checked 2026-12-01 (sources in ../title-and-description.md). The recruiter is a private person facing cases, so the episode does not name them.
Numbers are still being verified by the DMW (36 identified, at least 51 under review); the episode says so.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "kit"))
from podcast_lines import write

B, O, V, K = "bruno", "oscar", "vince", "kevin"
SCENES = [
    ("Kapihan ni Bruno", [
        (B, "Ako si Bruno. 9-to-5… at may kape pa ako."),
        (B, "Ito ang Kapihan ni Bruno, Episode 5. Ngayon, para sa lahat ng may kapamilya o kaibigan na gustong magtrabaho sa abroad."),
        (K, "Kevin here! Head of Staplers. Hindi pa nag-a-abroad. Pero nag-a-apply sa isip."),
        (O, "Oscar. Pare, may offer sa akin kahapon. Driver daw sa abroad. Malaki ang sweldo. Libre pa ang ticket!"),
        (V, "Vince. Oscar, huwag mo munang i-accept. Pakinggan mo muna ang episode na ito."),
        (B, "Ang topic natin: mga trabaho sa abroad na pangako ay sibilyan. Pero ayon sa mga ulat, nauwi sa military training sa Russia."),
        (O, "Teka. Military? Driver lang ang in-apply-an ko!"),
        (B, "'Yan mismo ang pag-uusapan natin."),
    ]),
    ("Ang nangyari", [
        (K, "Vince, ano ba talaga ang nangyari?"),
        (V, "Ayon sa DMW, may mga Pilipinong pinangakuan ng trabahong sibilyan sa Russia. Construction, cleaning, driver, security, o sa warehouse."),
        (V, "Pero pagdating doon, ayon sa kanila, isinama sila sa military training. Para sa giyera."),
        (O, "Grabe. Akala nila trabaho. Giyera pala."),
        (V, "Ngayong linggo, sabi ng DMW, 36 na ang natukoy nila. Labing-isa raw ang nasa training pa. At sinisiyasat pa nila ang hindi bababa sa 51."),
        (V, "Ayon sa DMW, buhay ang lahat ng 36 na natukoy, at kinakausap na nila ang mga pamilya. Kumikilos din ang DFA at ang embahada sa Moscow."),
        (B, "Hindi ito biro. Kaya ngayon, wala munang biruan sa part na 'to."),
        (K, "Sang-ayon."),
    ]),
    ("Paano sila napunta roon?", [
        (K, "Pero paano sila napunta roon? Hindi ba dumaan sa tamang proseso?"),
        (V, "'Yan ang punto. Ayon sa DMW, may recruiter na nag-o-operate daw mula sa isang agency sa Dubai. May kaso na ito ng illegal recruitment at estafa, at itinuturing nang pugante."),
        (V, "Sabi ni DMW Secretary Hans Leo Cacdac, kapag ang job offer sa abroad ay hindi dumaan sa DMW, ituring itong illegal recruitment. Kahit ano pa ang posisyon."),
        (O, "Kahit driver?"),
        (V, "Kahit driver. Kahit cleaner. Kahit Head of Staplers."),
        (K, "Hoy."),
        (V, "Ayon naman sa Bureau of Immigration, 86 na Pilipino ang napigilan nilang umalis dahil sa mga pekeng job offer na papunta sa mga lugar na may giyera."),
        (B, "Kaya kapag pinigilan ka sa airport, minsan, hindi 'yon kontrabida. Baka sila pa ang nagligtas sa 'yo."),
    ]),
    ("Mga red flag", [
        (K, "Okay, Vince. Paano malalaman kung bitag ang offer?"),
        (V, "Red flag number one. Hindi dumaan sa DMW. Walang lisensyadong agency, walang approved na job order."),
        (V, "Number two. Sa chat o social media lang ang usapan. Walang opisina, walang interview, walang requirements."),
        (V, "Number three. Pinapabayad ka agad, sa personal na account o e-wallet, para raw ma-reserve ang slot mo."),
        (O, "Uy, ganyan nga. Sabi sa akin, bayad muna para sa processing."),
        (V, "Number four. Sobrang taas ng sweldo, at sigurado ka na agad. Walang tanong, walang rejection."),
        (V, "Number five. Pinapadala ka gamit ang tourist visa, pero para magtrabaho."),
        (V, "At number six. Sinasabihan kang magdala pa ng kasama para mas mabilis ang alis mo."),
        (B, "Sa madaling salita. Kung masyadong maganda para maging totoo… parang increase na walang evaluation. Duda ka na."),
        (O, "Okay. Ide-decline ko na. Pero sasabihin ko muna kay Vince ang pangalan ng nag-offer."),
    ]),
    ("Paano mag-verify?", [
        (K, "So paano natin ive-verify ang isang job offer?"),
        (V, "Una, hanapin ang buong pangalan ng agency sa listahan ng mga lisensyadong agency sa website ng DMW."),
        (V, "Pangalawa, i-check din kung may approved na job order ang mismong trabaho. Kasi minsan, totoo ang agency, pero peke ang trabaho."),
        (V, "Pangatlo, makipag-usap lang sa awtorisadong tao ng agency, sa rehistradong opisina nila. Hindi sa kung sinong nag-message sa 'yo."),
        (V, "At kung may duda, tumawag sa DMW hotline, 1348."),
        (K, "1348. Isusulat ko 'yan. Gamit ang stapler."),
        (B, "Hindi ganyan gumagana ang stapler, Kevin."),
    ]),
    ("Para sa pamilya", [
        (O, "Paano kung may kamag-anak na nasa abroad na, at mukhang naloko?"),
        (V, "Makipag-ugnayan agad sa DMW, at sa embahada ng Pilipinas sa bansang iyon, sa pamamagitan ng DFA. Ibigay ang pangalan, lugar, at huling contact."),
        (V, "At kung may nag-recruit dito sa Pilipinas, i-report din sa DMW. Para hindi na madagdagan ang mabibiktima."),
        (B, "Marami sa atin, may kapamilya sa abroad. Ang pangarap nila, simple lang. Makapagpadala, makauwi."),
        (B, "Kaya bago umalis, isang tawag muna. Isang check muna. Mas mabuti nang mahuli ng isang linggo, kaysa mapunta sa maling lugar."),
        (K, "Lalim, Bruno."),
    ]),
    ("Ang natutunan natin", [
        (B, "Okay, recap. Ano'ng natutunan natin?"),
        (K, "Isa! Kapag hindi dumaan sa DMW ang job offer sa abroad, ituring itong illegal recruitment."),
        (O, "Dalawa! Kapag bayad muna sa personal na account, at sa chat lang ang usapan… red flag."),
        (V, "Tatlo. I-check ang agency at ang job order sa DMW. O tumawag sa 1348."),
        (B, "At apat. Kapag masyadong maganda para maging totoo… kape muna, bago pirma."),
        (V, "Patuloy pang bine-verify ng DMW ang mga numero. Basahin ang mga source sa description."),
        (B, "Ikaw, may natanggap ka na bang kahina-hinalang job offer? I-share mo sa comments, para may matuto ang iba."),
        (K, "Salamat sa pakikinig! Hanggang sa susunod na kwentuhan!"),
        (B, "Ako si Bruno. Ito ang Kapihan ni Bruno. If you know, you know."),
    ]),
]

if __name__ == "__main__":
    write(HERE, "bp05", 5, "Trabaho Ba o Bitag?",
          ["16:9 podcast, 1920x1080. Bruno (host), Kevin, Oscar, Vince (fact-checker).",
           "Facts checked 2026-12-01. DMW numbers are still being verified. The recruiter is not named. Non-partisan."], SCENES)
