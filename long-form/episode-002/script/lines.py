"""Kapihan ni Bruno, Episode 2: "Sweldo vs. Grocery" (16:9 podcast). Source of truth for the dialogue.
Facts checked 2026-12-01 (sources in ../title-and-description.md). The November inflation figure was not out yet:
the episode says so and uses October's PSA numbers. General talk only, not financial advice.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "kit"))
from podcast_lines import write

B, O, V, K = "bruno", "oscar", "vince", "kevin"
SCENES = [
    ("Kapihan ni Bruno", [
        (B, "Ako si Bruno. 9-to-5… at may kape pa ako."),
        (B, "Welcome back sa Kapihan ni Bruno. Episode 2 na tayo."),
        (K, "Kevin here! Head of Staplers. At ngayong Pasko, Head of Exchange Gift!"),
        (O, "Oscar! May chichirya pa rin. Pero parang lumiit na ang supot."),
        (V, "Vince. Fact-checker. At may punto si Oscar. Pag-uusapan natin kung bakit parang lumiliit ang lahat."),
        (B, "Paalala ulit. Hindi kami eksperto, at hindi ito financial advice. Kuwentuhan lang, pero may source."),
        (K, "So ano'ng topic, Bruno?"),
        (B, "Ang sweldo… laban sa grocery. At kung bakit laging talo ang sweldo."),
    ]),
    ("Bakit ang mahal?", [
        (O, "Pare, bumili ako ng bigas kahapon. Akala ko nagkamali ang kahera."),
        (B, "Hindi siya nagkamali, Oscar."),
        (V, "Hindi nga. Ayon sa PSA, ang inflation noong October, 7.8 percent. Mula 7.2 percent noong September."),
        (K, "Ano ba talaga ang inflation? Lagi ko 'yang naririnig, pero tumatango lang ako."),
        (V, "Inflation ang bilis ng pagtaas ng presyo. Sa 7.8 percent, ang nabibili mo ng isandaang piso noong isang taon, mga ₱108 na ngayon."),
        (B, "Pero ang sweldo ko, ganoon pa rin. Ang tumaas lang, ang presyo ng kape ko. Hindi ang dami."),
        (V, "Ito ang pinakamabilis na inflation mula pa noong February 2023."),
        (K, "Bakit nga ba ganito kabilis?"),
        (V, "Pangunahing dahilan, ang presyo ng langis. Dahil sa gulo sa Middle East, tumaas ang presyo ng gasolina at diesel."),
        (V, "At kapag tumaas ang krudo, tumataas din ang pamasahe, at ang gastos sa pagbiyahe ng pagkain."),
        (O, "Kaya pala lumiit ang chichirya ko. Bumiyahe pala."),
        (V, "Hindi ako sigurado kung 'yan ang dahilan sa chichirya mo, Oscar. Pero sige."),
    ]),
    ("Ang bigas", [
        (K, "Pero ang bigas! Bakit pati bigas?!"),
        (V, "Ang rice inflation noong October, 20.7 percent. Ibig sabihin, mas mahal ang bigas ng mga 20 percent kaysa noong isang taon."),
        (B, "Twenty percent. Mas mabilis pa sa promotion ko."),
        (O, "Bruno, hindi ka naman na-promote."),
        (B, "Na-promote ako. Walang increase lang."),
        (V, "Ayon sa mga ulat ngayong taon, maraming dahilan. Ang mahal na fuel at fertilizer dahil sa Middle East, ang tagtuyot at El Niño, at ang mahinang piso, kaya mas mahal ang imported na bigas."),
        (K, "Pero bumagal daw ang food inflation, 'di ba?"),
        (V, "Oo. Bumagal sa 6.4 percent, kasi bumagal ang pagtaas ng presyo ng isda at gulay. Pero ang bigas, tumaas pa rin."),
        (B, "So medyo okay ang gulay. Ang kanin, hindi. Problema 'yan. Pilipino tayo."),
    ]),
    ("Stagflation?", [
        (K, "May narinig akong salita sa balita. Stag… stag-something."),
        (V, "Stagflation."),
        (O, "Parang pangalan ng banda."),
        (V, "Stagflation. Kapag sabay na mataas ang presyo, pero mabagal ang paglago ng ekonomiya."),
        (V, "Noong third quarter, lumago ang ekonomiya ng 2.1 percent lang. Mas mababa sa inaasahan ng mga ekonomista na 3 percent."),
        (V, "Bumagal ang gastos ng mga pamilya, 2.4 percent lang. At bumaba ng 15.1 percent ang gastos ng gobyerno sa imprastraktura."),
        (B, "So lahat tayo, nagtitipid. Pati ang gobyerno."),
        (V, "May mga analyst na nagsasabing may senyales ng stagflation. Pero pinagtatalunan pa 'yan, hindi pa ito opisyal na tawag."),
        (K, "E paano ang trabaho? Ligtas ba tayo?"),
        (V, "Ayon sa PSA, ang unemployment noong September, 5.4 percent. Mga 2.86 milyong Pilipino ang walang trabaho."),
        (B, "Kaya kapag sinabi ng boss na magpasalamat ka at may trabaho ka… medyo tama siya. Medyo lang."),
    ]),
    ("Ang 13th month", [
        (K, "Pero may good news! Pasko na! May 13th month pay!"),
        (O, "Yehey! Pambili ng bagong cellphone!"),
        (V, "Teka. Ang 13th month pay, required ng batas para sa mga rank-and-file na empleyado. Hindi bababa sa one-twelfth ng basic salary mo sa buong taon."),
        (V, "At dapat maibigay on or before December 24."),
        (B, "Teka. Operations Manager ako. Kasama ba ako?"),
        (V, "Sa batas, rank-and-file ang sakop. Pero maraming kompanya, nagbibigay pa rin sa lahat."),
        (B, "Na-promote nang walang increase… baka pati 13th month, wala rin."),
        (K, "Relate!"),
        (O, "So hindi na bagong cellphone?"),
        (V, "Desisyon mo 'yan, Oscar. Pero sa ganitong presyo, baka mas mahalaga ang Noche Buena."),
    ]),
    ("Ang Noche Buena", [
        (O, "Magkano ba dapat ang budget sa Noche Buena?"),
        (V, "Noong 2025, sinabi ng DTI Secretary na kaya raw ang ₱500 na Noche Buena para sa pamilyang may apat na miyembro. Simpleng handa."),
        (K, "₱500?! Isang keso de bola pa lang 'yan!"),
        (V, "Maraming umalma noon. Para naman sa 2026, wala pang lumalabas na bagong Noche Buena price guide ng DTI, sa huling check namin."),
        (V, "Paalala lang. Ang price guide, gabay sa paghahambing ng presyo. Hindi 'yan price ceiling."),
        (B, "So gamitin ang guide. Mag-compare bago bumili."),
        (O, "Ako, magko-compare sa tatlong tindahan. Tapos bibili ako sa pinakamalapit."),
        (B, "Pwede na."),
    ]),
    ("Hanggang kailan?", [
        (K, "Kailan ba bababa ang presyo?"),
        (V, "Walang makakasiguro. Pero sa poll ng BusinessWorld, inaasahan ng mga ekonomista na bahagyang bababa ang inflation noong November, mga 7.6 percent."),
        (V, "Dahil 'yan sa mas mababang presyo ng langis. Ilalabas ng PSA ang opisyal na numero ngayong unang linggo ng December."),
        (V, "May ekonomista rin na nagsabing puwedeng manatili ang inflation sa 7 hanggang 8 percent hanggang mga February 2027."),
        (B, "So hindi pa tapos ang tag-tipid."),
        (K, "Pero hindi ibig sabihin na wala na tayong pag-asa!"),
        (O, "Oo! May pag-asa pa! Basta may kape."),
        (B, "Ayan. Natuto ka na, Oscar."),
    ]),
    ("Ang natutunan natin", [
        (B, "Okay, recap. Ano'ng natutunan natin ngayong linggo?"),
        (K, "Isa! Inflation noong October, 7.8 percent. Ang langis ang pangunahing dahilan."),
        (O, "Dalawa! Ang bigas, 20 percent ang itinaas. Ingat sa kanin."),
        (V, "Tatlo. Mabagal ang ekonomiya, 2.1 percent noong third quarter. Bantayan ang mga susunod na datos."),
        (B, "At apat. Ang 13th month, dapat on or before December 24. Hindi ito financial advice. Payo lang ng kaibigan: planuhin bago gastusin."),
        (V, "Hindi pa lumalabas ang November inflation. Abangan ang PSA, at basahin ang mga source sa description."),
        (B, "Ikaw, saan mapupunta ang 13th month mo? I-comment mo sa baba."),
        (K, "At sa susunod na episode: saan napupunta ang buwis natin? Ang flood control."),
        (B, "Ako si Bruno. Ito ang Kapihan ni Bruno. If you know, you know."),
    ]),
]

if __name__ == "__main__":
    write(HERE, "bp02", 2, "Sweldo vs. Grocery",
          ["16:9 podcast, 1920x1080. Bruno (host), Kevin, Oscar, Vince (fact-checker).",
           "Facts checked 2026-12-01. October 2026 PSA figures; November not yet released. Not financial advice."], SCENES)
