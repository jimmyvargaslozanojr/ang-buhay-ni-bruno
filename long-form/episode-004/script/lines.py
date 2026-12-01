"""Kapihan ni Bruno, Episode 4: "Dalawang Paglilitis" (16:9 podcast, the ICC trial and the impeachment trial). Source of truth for the dialogue.
Facts checked 2026-12-01 (sources in ../title-and-description.md). Explainer only: what the ICC is, how impeachment works,
what presumption of innocence means. Both accused deny the charges; the episode says so, takes no side and guesses no verdict.
"""
import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "kit"))
from podcast_lines import write

B, O, V, K = "bruno", "oscar", "vince", "kevin"
SCENES = [
    ("Kapihan ni Bruno", [
        (B, "Ako si Bruno. 9-to-5… at may kape pa ako."),
        (B, "Ito ang Kapihan ni Bruno, Episode 4. At ngayong linggo, dalawang malaking paglilitis ang nasa balita."),
        (K, "Kevin here! Naka-seryoso mode ulit."),
        (O, "Oscar. Ang dami kong narinig sa group chat. Kaya nandito ako, para malaman kung alin ang totoo."),
        (V, "Vince. Paalala muna. Explainer lang ito. Hindi kami huhula ng hatol, at wala kaming kinakampihan."),
        (V, "Sa parehong kaso, mga paratang pa lang ang lahat. Itinatanggi nila ang mga ito, at may karapatan silang ipagtanggol ang sarili."),
        (B, "Kaya ngayon, hindi tayo magde-debate. Mag-aaral tayo. Parang training sa opisina. Pero may kape."),
        (K, "Ano'ng dalawang kaso?"),
        (B, "Ang kaso ni dating Pangulong Rodrigo Duterte sa ICC. At ang impeachment trial ni Vice President Sara Duterte sa Senado."),
    ]),
    ("Ano ang ICC?", [
        (O, "Ang ICC… International Coffee Council?"),
        (B, "Sana nga."),
        (V, "International Criminal Court. Nasa The Hague, sa Netherlands. Dinidinig nito ang pinakamabibigat na krimen, tulad ng crimes against humanity."),
        (K, "Pero 'di ba umalis na ang Pilipinas sa ICC?"),
        (V, "Oo, noong 2019. Pero ayon sa ICC, may hurisdiksyon pa rin ito sa mga krimeng nangyari habang miyembro pa ang bansa."),
        (V, "Nasa kustodiya ng ICC si dating Pangulong Duterte mula pa noong March 2025."),
        (O, "Matagal na pala."),
        (V, "At noong November 30, nagsimula na ang paglilitis."),
    ]),
    ("Ang kaso sa ICC", [
        (K, "Ano ba ang mga kaso?"),
        (V, "Tatlong counts ng crimes against humanity of murder at attempted murder, mula November 2011 hanggang March 2019, ayon sa prosekusyon."),
        (V, "Sakop daw nito ang mga pagpatay sa Davao City noong mayor pa siya, at mga pagpatay sa kampanya kontra droga noong presidente na siya."),
        (V, "Sa unang araw ng paglilitis, not guilty ang sagot niya sa lahat ng tatlong kaso."),
        (V, "Ayon naman sa kanyang abogado, hindi umaabot ang kaso sa antas ng crimes against humanity, kaya dapat daw itong ibasura."),
        (O, "So sino ang tama?"),
        (V, "'Yan ang trabaho ng mga hukom. Sila ang makikinig sa ebidensya at sa mga testigo. Hindi tayo, at hindi ang comment section."),
        (K, "Gaano katagal 'yan?"),
        (V, "Walang petsa ang ICC kung kailan matatapos. Maaaring ilang buwan, o ilang taon."),
        (B, "Mas matagal pa sa probationary period ko."),
    ]),
    ("Ano ang impeachment?", [
        (K, "Okay, sunod. Ano naman ang impeachment? Kulungan ba 'yan?"),
        (V, "Hindi. Ang impeachment, paraan ng Konstitusyon para panagutin ang matataas na opisyal. Hindi ito kasong kriminal."),
        (V, "Dalawang hakbang. Una, ang House ang nag-i-impeach, parang nagsasampa ng kaso. Pangalawa, ang Senado ang naglilitis."),
        (V, "Ang mga senador ang nagsisilbing hukom. Kailangan ng dalawang-katlo, labing-anim sa dalawampu't apat na senador, para ma-convict."),
        (O, "At kung ma-convict?"),
        (V, "Matatanggal sa puwesto, at hindi na puwedeng humawak ng posisyon sa gobyerno. Pero hindi ito kulong."),
        (B, "Parang performance review ng buong bansa. Pero ang HR, dalawampu't apat na senador."),
    ]),
    ("Ang kaso ni VP Sara", [
        (K, "So ano ang nangyari kay VP Sara?"),
        (V, "Noong May 11, 2026, inaprubahan ng 257 na miyembro ng House ang Articles of Impeachment laban sa kanya. Pangalawang beses na ito."),
        (V, "Apat ang articles. Ang alegasyon ng maling paggamit ng confidential funds, unexplained wealth, panunuhol daw sa ilang opisyal ng DepEd, at mga banta raw laban sa Pangulo."),
        (V, "Itinatanggi ni VP Sara ang lahat ng ito. Ayon sa kanyang kampo, pulitika lang ito, at walang matibay na ebidensya."),
        (V, "Nagsimula ang paglilitis sa Senado noong July 6. At sa December 4, nakatakda siyang tumestigo para ipagtanggol ang sarili."),
        (O, "Sa Friday na 'yon, ah!"),
        (V, "Oo. Kusa raw siyang haharap, kaya hindi na kailangan ng subpoena."),
        (K, "Kaya abangan natin. Pero huwag munang manghula."),
    ]),
    ("Inosente hangga't…", [
        (O, "Pero pare, sa Facebook, may hatol na ang lahat. Guilty na raw. O inosente na raw."),
        (V, "'Yan ang problema. Sa batas, may tinatawag na presumption of innocence."),
        (V, "Ibig sabihin, inosente ang akusado hangga't hindi napapatunayang guilty. Ang prosekusyon ang kailangang magpatunay, hindi ang akusado."),
        (V, "Sa ICC, kailangan itong mapatunayan beyond reasonable doubt. Sa impeachment naman, ang mga senador ang boboto batay sa ebidensya."),
        (B, "Kahit sa opisina. Kapag nawala ang stapler, hindi agad si Kevin ang may sala."),
        (K, "Salamat, Bruno. Kahit lagi akong suspek."),
        (O, "Kasi lagi kang may hawak na stapler."),
    ]),
    ("Paano pag-usapan?", [
        (K, "Paano ba natin 'to pag-uusapan nang hindi nag-aaway ang pamilya sa Noche Buena?"),
        (V, "Una, sa balita at sa opisyal na source kumuha ng impormasyon. Hindi sa screenshot na walang pinanggalingan."),
        (V, "Pangalawa, ihiwalay ang opinyon sa facts. Puwede kang may opinyon. Pero ang facts, pareho dapat para sa lahat."),
        (O, "Pangatlo! Huwag mag-share ng edited na video. Natuto na ako sa Episode 3."),
        (B, "Character development ulit."),
        (V, "At pang-apat. Igalang ang proseso. Hayaang magtrabaho ang korte at ang Senado."),
        (B, "Puwedeng magkaiba ang paniniwala natin. Pero iisa pa rin ang kape sa mesa."),
    ]),
    ("Ang natutunan natin", [
        (B, "Okay, recap. Ano'ng natutunan natin?"),
        (K, "Isa! Ang ICC, korte para sa pinakamabibigat na krimen. Nagsimula ang paglilitis noong November 30, at not guilty ang sagot ni dating Pangulong Duterte."),
        (O, "Dalawa! Ang impeachment, hindi kulungan. Pagtanggal sa puwesto ang puwedeng parusa, at kailangan ng labing-anim na boto."),
        (V, "Tatlo. Inosente ang akusado hangga't hindi napapatunayang guilty. Sa parehong kaso."),
        (B, "At apat. Sa balita kumuha ng facts. Hindi sa group chat."),
        (V, "Lahat ng nabanggit, mga paratang pa lang. Basahin ang mga source sa description."),
        (B, "Ikaw, paano kayo nag-uusap tungkol sa balita sa pamilya ninyo? I-comment mo sa baba. Nang mahinahon."),
        (K, "Salamat sa pakikinig! Hanggang sa susunod na kwentuhan!"),
        (B, "Ako si Bruno. Ito ang Kapihan ni Bruno. If you know, you know."),
    ]),
]

if __name__ == "__main__":
    write(HERE, "bp04", 4, "Dalawang Paglilitis",
          ["16:9 podcast, 1920x1080. Bruno (host), Kevin, Oscar, Vince (fact-checker).",
           "Facts checked 2026-12-01. Explainer only. Both accused deny the charges and are presumed innocent. Non-partisan."], SCENES)
