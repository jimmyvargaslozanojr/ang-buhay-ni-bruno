"""Shared writer for Kapihan ni Bruno scripts (Ep. 2 onward).
An episode's script/lines.py defines SCENES = [(title, [(who, text), ...]), ...] and calls write(...), which makes
  ../audio/dialogue/<code>-dialogue-queue.json   (for studio/tools/make_temp_voices.py)
  ./script.md                                    (the readable script)
SAY maps how the Filipino neural voice should read numbers and symbols (audio only; subtitles keep the text).
"""
import json, pathlib, re

SAY = [
    ("Episode 6", "Episode six"), ("December 1 hanggang 24", "December one hanggang twenty-four"), ("December 2,", "December two,"),
    ("December 9", "December nine"), ("December 17", "December seventeen"), ("63.79", "sixty-three seventy-nine"),
    ("5.50 percent", "five point five percent"), ("437 bilyong", "apat na raan at tatlumpu't pitong bilyong"), ("ng 2027", "ng twenty twenty-seven"),
    ("Episode 5", "Episode five"), ("hotline, 1348", "hotline, one-three-four-eight"), ("1348.", "one-three-four-eight."), ("sa 1348", "sa one-three-four-eight"),
    ("36 na", "thirty-six na"), ("ng 36", "ng thirty-six"), ("bababa sa 51", "bababa sa fifty-one"), ("86 na", "eighty-six na"),
    ("May 11, 2026", "May eleven, twenty twenty-six"), ("November 30", "November thirty"), ("July 6", "July six"),
    ("November 2011", "November twenty eleven"), ("2019", "twenty nineteen"), ("257 na", "dalawang daan at limampu't pitong"),
    ("Episode 4", "Episode four"), ("Episode 3", "Episode three"),
    ("9-to-5", "nine-to-five"), ("3-in-1", "three-in-one"), ("13th month", "thirteenth month"),
    ("December 24", "December twenty-four"), ("December 4", "December four"), ("November 12", "November twelve"),
    ("February 2027", "February twenty twenty-seven"), ("2026", "twenty twenty-six"), ("2025", "twenty twenty-five"), ("2023", "twenty twenty-three"), ("2016", "twenty sixteen"),
    ("7.8 percent", "seven point eight percent"), ("7.2 percent", "seven point two percent"), ("7.6 percent", "seven point six percent"),
    ("20.7 percent", "twenty point seven percent"), ("6.4 percent", "six point four percent"), ("2.1 percent", "two point one percent"),
    ("2.4 percent", "two point four percent"), ("15.1 percent", "fifteen point one percent"), ("5.4 percent", "five point four percent"),
    ("3 percent", "three percent"), ("20 percent", "twenty percent"), ("7 hanggang 8 percent", "seven hanggang eight percent"),
    ("2.86 milyong", "dalawang milyon at walong daan at animnapung libong"),
    ("₱180 bilyon", "isandaan at walumpung bilyong piso"), ("₱92.8 milyong", "siyamnapu't dalawang punto walong milyong piso na"),
    ("₱50 milyon", "limampung milyong piso"), ("₱500", "limandaang piso"), ("₱20", "beinte pesos"), ("₱108", "isandaan at walong piso"),
    ("79 na kaso", "seventy-nine na kaso"), ("75 sa", "seventy-five sa"), ("4 sa mga", "apat sa mga"),
]


def say(text):
    for a, b in SAY:
        text = text.replace(a, b)
    return text


def write(here, code, ep, title, header, scenes):
    here = pathlib.Path(here)
    lines, md = [], [f"# Kapihan ni Bruno, Episode {ep}: {title}", "", *header, ""]
    for s, (stitle, ls) in enumerate(scenes, 1):
        md += [f"## {s}. {stitle}", ""]
        for n, (who, text) in enumerate(ls, 1):
            lid = f"{code}_scene{s:02d}_line{n:02d}"
            l = {"id": lid, "scene_id": s, "scene_title": stitle, "character": who, "text": text,
                 "start_sec": 0, "end_sec": 0, "filename": f"{lid}_{who}.wav"}
            if say(text) != text:
                l["say_neural"] = say(text)
            lines.append(l)
            md.append(f"**{who.upper()}:** {text}  ")
        md.append("")
    left = [l["text"] for l in lines if re.search(r"\d", l.get("say_neural", l["text"]))]
    q = {"project": "Ang Buhay ni Bruno", "series": "Kapihan ni Bruno", "season": 0, "episode": ep, "title": title,
         "format": "16:9", "resolution": "1920x1080", "fps": 30, "lines": lines}
    out = here.parent / "audio" / "dialogue"; out.mkdir(parents=True, exist_ok=True)
    json.dump(q, open(out / f"{code}-dialogue-queue.json", "w", encoding="utf-8"), indent=2, ensure_ascii=False)
    (here / "script.md").write_text("\n".join(md), encoding="utf-8")
    print(len(lines), "lines,", sum(len(l["text"].split()) for l in lines), "words")
    for t in left:
        print("  digits left for the voice:", t)
