"""Generate the 2D puppet rigs (SVG + rig.json) for Ang Buhay ni Bruno.

Same rig layout as the Pipz puppets (feet on y=500, head pivot at the neck, arms as shoulder/elbow/hand), so
studio/puppet-kit/puppet.js drives them unchanged. Characters are human office workers: skin, hair, outfit,
lanyard ID and a per-character prop. Bruno's coffee cup is `prop-cup` (always upright in the cup poses).

Usage: python make_puppets.py [name ...]     (no names = all)
"""
import json, os, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'characters')

C = {
  'bruno': dict(desc='Bruno, 32, tired-but-dignified office worker: short side-part hair, light stubble, eye bags, light-blue polo with a coffee stain, lanyard + office ID, dark slacks, worn brown leather shoes, coffee cup',
    skin=('#E2AE84', '#C98E62', '#A86E46'), line='#3A2418', hair='sidepart', haircol=('#2A211C', '#120D0A'),
    top='polo', shirt=('#8EC3E6', '#5E9CC8'), accent='#F2C94C', pants='#3A3F4A', shoes='#6B4426',
    stubble=True, bags=True, stain=True, brows=7, extra=['lanyard'], prop='cup', id_col='#2E86DE'),
  'sir-ramos': dict(desc='Sir Ramos, the boss: cream barong with embroidery, receding grey-streaked hair, moustache, glasses on the nose, blue folder',
    skin=('#D9A276', '#BF8458', '#9A6238'), line='#3A2418', hair='receding', haircol=('#6E6A66', '#3C3936'),
    top='barong', shirt=('#F6F0DC', '#E2D8B8'), accent='#C9A44A', pants='#26282E', shoes='#1A1412',
    moustache=True, glasses='half', brows=9, extra=[], prop='folder'),
  'ms-leng': dict(desc='Ms. Leng, early 30s: shoulder-length black hair with bangs, lilac cardigan over a white blouse, lanyard + ID, sticky notes',
    skin=('#F0C6A0', '#DDA77E', '#BD845C'), line='#3A2418', hair='bobbangs', haircol=('#2A1E1A', '#0F0A08'),
    top='cardigan', shirt=('#FFFFFF', '#E9E9EF'), jacket=('#B9A2E0', '#8E73C2'), accent='#FFD66B', pants='#3C3550', shoes='#2A2230',
    lashes=True, blush=True, brows=5, extra=['lanyard'], prop='note', id_col='#E84F9A'),
  'kevin': dict(desc='Kevin, the coworker who panics: messy hair, green checked polo, lanyard + ID, always holding a random office object (stapler)',
    skin=('#D29A6C', '#B97D52', '#956034'), line='#3A2418', hair='messy', haircol=('#2E241E', '#140E0B'),
    top='polo', shirt=('#7CCB8A', '#4E9E5E'), checks=True, accent='#F2C94C', pants='#4A4E58', shoes='#2B2B2B',
    brows=7, extra=['lanyard'], prop='stapler', id_col='#27AE60'),
  'oscar': dict(desc="Oscar, 32, Bruno's childhood friend: short buzz cut, big grin, orange crew-neck tee, lanyard + ID, a bag of chichirya",
    skin=('#C98E5E', '#AE7446', '#8A562C'), line='#3A2418', hair='buzz', haircol=('#2A211C', '#120D0A'),
    top='tee', shirt=('#F59A4A', '#D9772A'), accent='#FFF8EC', pants='#355070', shoes='#3A3A3A',
    brows=8, extra=['lanyard'], prop='chips', id_col='#E67E22'),
  'vince': dict(desc="Vince, 32, Bruno's childhood friend: neatly combed hair, rectangular glasses, navy polo, lanyard + ID, planner with a highlighter",
    skin=('#E6B48C', '#CC966A', '#A9744A'), line='#3A2418', hair='combed', haircol=('#1E1814', '#0A0806'),
    top='polo', shirt=('#4A6A9A', '#30507E'), accent='#F2C94C', pants='#2E2E36', shoes='#1A1412',
    glasses='full', brows=6, extra=['lanyard'], prop='planner', id_col='#8E44AD'),
}

EXPRS = ['neutral', 'deadpan', 'happy', 'excited', 'confident', 'thinking', 'surprised', 'worried', 'annoyed', 'sad', 'kilig']

# arms: [shoulder, elbow, hand]. The cup poses keep (elbow - shoulder) = 82 so the cup stays upright.
POSES = {
  'idle':      {'arms': {'r': [8, 6, 'open'], 'l': [8, 6, 'open']}, 'head': {'tilt': 0, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}},
  'cup':       {'arms': {'r': [12, 94, 'fist'], 'l': [8, 6, 'open']}, 'head': {'tilt': 0, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}, 'props': {'cup': True}},
  'cup-tired': {'arms': {'r': [6, 88, 'fist'], 'l': [4, 4, 'open']}, 'head': {'tilt': 5, 'dy': 8}, 'torso': {'lean': 3, 'slump': 0.03}, 'props': {'cup': True}},
  'sip':       {'arms': {'r': [40, 122, 'fist'], 'l': [8, 6, 'open']}, 'head': {'tilt': -4, 'dy': 0}, 'torso': {'lean': -1, 'slump': 0}, 'props': {'cup': True}},
  'raise-cup': {'arms': {'r': [108, 190, 'fist'], 'l': [8, 6, 'open']}, 'head': {'tilt': 4, 'dy': 0}, 'torso': {'lean': 2, 'slump': 0}, 'props': {'cup': True}},
  'cup-shrug': {'arms': {'r': [12, 94, 'fist'], 'l': [55, -70, 'open']}, 'head': {'tilt': 7, 'dy': 2}, 'torso': {'lean': 0, 'slump': 0}, 'props': {'cup': True}},
  'collar':    {'arms': {'r': [12, 94, 'fist'], 'l': [14, 152, 'fist']}, 'head': {'tilt': 6, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}, 'props': {'cup': True}},
  'lanyard':   {'arms': {'r': [12, 94, 'fist'], 'l': [20, 100, 'fist']}, 'head': {'tilt': -3, 'dy': 4}, 'torso': {'lean': 0, 'slump': 0}, 'props': {'cup': True}},
  'point':     {'arms': {'r': [118, -22, 'point'], 'l': [8, 8, 'open']}, 'head': {'tilt': 5, 'dy': 0}, 'torso': {'lean': 3, 'slump': 0}},
  'point-l':   {'arms': {'r': [8, 8, 'open'], 'l': [118, -22, 'point']}, 'head': {'tilt': -5, 'dy': 0}, 'torso': {'lean': -3, 'slump': 0}},
  'present':   {'arms': {'r': [24, 92, 'fist'], 'l': [100, -30, 'open']}, 'head': {'tilt': -4, 'dy': 0}, 'torso': {'lean': -2, 'slump': 0}, 'props': {'item': True}},
  'hold':      {'arms': {'r': [24, 92, 'fist'], 'l': [8, 6, 'open']}, 'head': {'tilt': 6, 'dy': 4}, 'torso': {'lean': 2, 'slump': 0}, 'props': {'item': True}},
  'phone':     {'arms': {'r': [3, 85, 'fist'], 'l': [8, 6, 'open']}, 'head': {'tilt': 6, 'dy': 6}, 'torso': {'lean': 2, 'slump': 0.01}, 'props': {'phone': True}},
  'wave':      {'arms': {'r': [130, -60, 'open'], 'l': [8, 6, 'open']}, 'head': {'tilt': 6, 'dy': 0}, 'torso': {'lean': 2, 'slump': 0}},
  'thumbs-up': {'arms': {'r': [30, -150, 'thumb'], 'l': [8, 6, 'open']}, 'head': {'tilt': 4, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}},
  'crossed':   {'arms': {'r': [20, 112, 'fist'], 'l': [24, 104, 'fist']}, 'head': {'tilt': -3, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}},
  'think':     {'arms': {'r': [8, 6, 'open'], 'l': [-42, 104, 'fist']}, 'head': {'tilt': -7, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}},
  'shrug':     {'arms': {'r': [55, -70, 'open'], 'l': [55, -70, 'open']}, 'head': {'tilt': 6, 'dy': 2}, 'torso': {'lean': 0, 'slump': 0}},
  'panic':     {'arms': {'r': [144, -59, 'open'], 'l': [144, -59, 'open']}, 'head': {'tilt': 0, 'dy': 4}, 'torso': {'lean': 0, 'slump': 0.01}},
  'celebrate': {'arms': {'r': [150, -25, 'fist'], 'l': [150, -25, 'fist']}, 'head': {'tilt': 0, 'dy': -4}, 'torso': {'lean': 0, 'slump': -0.02}},
  'defeated':  {'arms': {'r': [2, 2, 'open'], 'l': [2, 2, 'open']}, 'head': {'tilt': 4, 'dy': 16}, 'torso': {'lean': 5, 'slump': 0.05}},
  'salute':    {'arms': {'r': [92, -132, 'open'], 'l': [8, 6, 'open']}, 'head': {'tilt': -3, 'dy': -2}, 'torso': {'lean': 0, 'slump': -0.02}},
  'clap':      {'arms': {'r': [26, 112, 'open'], 'l': [26, 112, 'open']}, 'head': {'tilt': 4, 'dy': 0}, 'torso': {'lean': 0, 'slump': 0}},
  'dance-a':   {'arms': {'r': [108, 190, 'fist'], 'l': [130, -60, 'open']}, 'head': {'tilt': -8, 'dy': 0}, 'torso': {'lean': -4, 'slump': 0}, 'props': {'cup': True}},
  'dance-b':   {'arms': {'r': [12, 94, 'fist'], 'l': [55, -70, 'open']}, 'head': {'tilt': 8, 'dy': 6}, 'torso': {'lean': 4, 'slump': 0.02}, 'props': {'cup': True}},
}

EY, EX = -80, 38


def hair(c, p):
    L, k = c['line'], c['hair']
    g = f'url(#{p}-hair)'
    d = {
      # short, neat side part with a little volume on top
      'sidepart': 'M -92 -96 Q -100 -184 -20 -196 Q 60 -206 94 -150 Q 100 -126 94 -98 Q 86 -140 56 -150 Q 10 -164 -34 -150 L -40 -170 Q -60 -140 -92 -96 Z',
      # thinning on top, grey at the sides
      'receding': 'M -94 -84 Q -100 -150 -70 -166 Q -60 -140 -80 -118 Q -84 -100 -94 -84 Z M 94 -84 Q 100 -150 70 -166 Q 60 -140 80 -118 Q 84 -100 94 -84 Z M -36 -182 Q 0 -190 36 -182 Q 10 -176 0 -170 Q -10 -176 -36 -182 Z',
      # shoulder-length bob with straight bangs
      'bobbangs': 'M -104 10 Q -118 -100 -96 -160 Q -60 -204 0 -204 Q 60 -204 96 -160 Q 118 -100 104 10 Q 96 20 84 10 Q 90 -60 84 -110 Q 50 -112 30 -124 Q 0 -112 -30 -124 Q -50 -112 -84 -110 Q -90 -60 -84 10 Q -96 20 -104 10 Z',
      # short buzz cut hugging the skull
      'buzz':     'M -92 -100 Q -98 -176 0 -184 Q 98 -176 92 -100 Q 80 -150 0 -154 Q -80 -150 -92 -100 Z',
      # neat, combed to one side with a clean part
      'combed':   'M -94 -94 Q -102 -190 0 -198 Q 96 -196 96 -104 Q 88 -150 60 -158 L -50 -162 Q -76 -150 -94 -94 Z M -50 -162 Q 0 -190 60 -158',
      'messy':    'M -90 -110 L -96 -160 L -66 -150 L -64 -196 L -30 -168 L -10 -212 L 12 -170 L 40 -204 L 50 -164 L 84 -180 L 82 -140 L 98 -120 Q 70 -150 0 -150 Q -60 -150 -90 -110 Z',
    }[k]
    return f'<path d="{d}" fill="{g}" stroke="{L}" stroke-width="5" stroke-linejoin="round"/>'


def face_base(c, p):
    L = c['line']; sk = f'url(#{p}-fur)'
    s = ''
    # ears
    s += ''.join(f'<ellipse cx="{x}" cy="-74" rx="20" ry="26" fill="{sk}" stroke="{L}" stroke-width="5"/><path d="M {x - 6 * (1 if x > 0 else -1)} -84 Q {x + 4 * (1 if x > 0 else -1)} -74 {x - 4 * (1 if x > 0 else -1)} -62" fill="none" stroke="{L}" stroke-width="3" opacity="0.5"/>' for x in (-92, 92))
    if c['hair'] == 'bobbangs':  # back hair behind the face
        s += f'<path d="M -104 10 Q -118 -100 -96 -160 L 96 -160 Q 118 -100 104 10 Z" fill="url(#{p}-hair)" stroke="{L}" stroke-width="5"/>'
    # face: rounded, slightly wider jaw
    s += f'<path d="M -88 -110 Q -92 -180 0 -182 Q 92 -180 88 -110 L 90 -40 Q 90 12 40 24 Q 0 32 -40 24 Q -90 12 -90 -40 Z" fill="{sk}" stroke="{L}" stroke-width="6" stroke-linejoin="round"/>'
    s += f'<path d="M 58 -150 Q 90 -120 86 -40 Q 84 6 44 20 Q 72 -30 66 -110 Z" fill="{c["skin"][2]}" opacity="0.28"/>'
    if c.get('stubble'):
        s += f'<path d="M -70 -10 Q -60 24 0 28 Q 60 24 70 -10 Q 40 12 0 12 Q -40 12 -70 -10 Z" fill="#3A2A20" opacity="0.16"/>'
        s += ''.join(f'<circle cx="{x}" cy="{y}" r="1.6" fill="#2A1C14" opacity="0.45"/>' for x, y in [(-52, 4), (-40, 12), (-26, 16), (-10, 18), (8, 18), (24, 16), (40, 12), (54, 4), (-46, -4), (48, -4), (-18, 22), (16, 22)])
    if c.get('blush'):
        s += ''.join(f'<ellipse cx="{x}" cy="-44" rx="18" ry="9" fill="#F28A9A" opacity="0.35"/>' for x in (-56, 56))
    s += hair(c, p)
    # nose
    s += f'<path d="M -4 -64 Q -10 -46 -14 -40 Q -4 -34 10 -40" fill="none" stroke="{L}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
    if c.get('moustache'):
        s += f'<path d="M -40 -22 Q -20 -36 0 -28 Q 20 -36 40 -22 Q 24 -16 0 -20 Q -24 -16 -40 -22 Z" fill="#4A4542" stroke="{L}" stroke-width="3"/>'
    return s


def eyes(c, p, kind):
    L, iris = c['line'], '#3A2214'
    lx, rx = -EX, EX
    bw = c.get('brows', 7); brc = c['haircol'][1]

    def open_eye(ry=19, rx_=17, dy=0):
        s = (f'<ellipse cx="{lx}" cy="{EY+dy}" rx="{rx_}" ry="{ry}" fill="#FFF" stroke="{L}" stroke-width="3"/>'
             f'<ellipse cx="{rx}" cy="{EY+dy}" rx="{rx_}" ry="{ry}" fill="#FFF" stroke="{L}" stroke-width="3"/>'
             f'<g class="pupil"><circle cx="{lx}" cy="{EY+dy+2}" r="10" fill="{iris}"/><circle cx="{rx}" cy="{EY+dy+2}" r="10" fill="{iris}"/>'
             f'<circle cx="{lx}" cy="{EY+dy+2}" r="5" fill="#0B0B0D"/><circle cx="{rx}" cy="{EY+dy+2}" r="5" fill="#0B0B0D"/>'
             f'<circle cx="{lx+4}" cy="{EY+dy-3}" r="3" fill="#FFF"/><circle cx="{rx+4}" cy="{EY+dy-3}" r="3" fill="#FFF"/></g>')
        if c.get('lashes'):
            s += ''.join(f'<path d="M {x+sx*rx_*0.7} {EY+dy-ry*0.7} l {sx*8} -8" stroke="{L}" stroke-width="4" stroke-linecap="round"/>' for x, sx in ((lx, -1), (rx, 1)))
        return s

    def lid(top):  # upper lid whose lower edge sits `top` px below the top of the eye
        f = f'url(#{p}-fur)'; e = EY - 18 + top
        return ''.join(f'<path d="M {x-21} {e} Q {x} {e+5} {x+21} {e} L {x+21} {EY-26} L {x-21} {EY-26} Z" fill="{f}" stroke="{L}" stroke-width="3"/>' for x in (lx, rx))

    def brows(ly, ry_, inner=0, outer=0):
        return (f'<path d="M {lx-22} {EY+ly+outer} Q {lx} {EY+ly-5} {lx+20} {EY+ly+inner}" fill="none" stroke="{brc}" stroke-width="{bw}" stroke-linecap="round"/>'
                f'<path d="M {rx-20} {EY+ry_+inner} Q {rx} {EY+ry_-5} {rx+22} {EY+ry_+outer}" fill="none" stroke="{brc}" stroke-width="{bw}" stroke-linecap="round"/>')
    bags = ''.join(f'<path d="M {x-14} {EY+24} Q {x} {EY+32} {x+14} {EY+24}" fill="none" stroke="#8A5A3A" stroke-width="3" opacity="0.55"/>' for x in (lx, rx)) if c.get('bags') else ''
    arcs = ''.join(f'<path d="M {x-18} {EY+4} Q {x} {EY-15} {x+18} {EY+4}" fill="none" stroke="{L}" stroke-width="6" stroke-linecap="round"/>' for x in (lx, rx))
    out = {
      'neutral':   open_eye() + brows(-32, -32),
      'deadpan':   open_eye(18, 17, 2) + lid(17) + brows(-26, -26, 2, 2),
      'happy':     arcs + brows(-34, -34),
      'excited':   open_eye(23, 19, -2) + brows(-42, -42, -4, 4),
      'confident': open_eye() + lid(6) + brows(-30, -36, 4, -2),
      'thinking':  open_eye() + brows(-28, -42, 2, 0),
      'surprised': open_eye(24, 20, -3) + brows(-48, -48),
      'worried':   open_eye(20, 17) + brows(-38, -38, -10, 6),
      'annoyed':   open_eye(18, 17) + lid(12) + brows(-28, -28, 8, -6),
      'sad':       open_eye(18, 16, 2) + lid(5) + brows(-34, -34, -10, 8),
      'kilig':     arcs + brows(-38, -38, -4, 2) + ''.join(f'<ellipse cx="{x}" cy="-44" rx="20" ry="10" fill="#FF6F8E" opacity="0.55"/>' for x in (-56, 56)),
    }[kind]
    return out + bags


def mouth_rest(c, kind):
    L, M = c['line'], '#5A1E1E'
    return {
      'neutral':   f'<path d="M -20 -4 Q 0 4 20 -4" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'deadpan':   f'<path d="M -20 -2 L 20 -2" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'happy':     f'<path d="M -30 -12 Q 0 24 30 -12 Q 0 -2 -30 -12 Z" fill="{M}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/><path d="M -22 -7 Q 0 2 22 -7" fill="none" stroke="#FFF" stroke-width="4"/>',
      'excited':   f'<path d="M -36 -14 Q 0 38 36 -14 Q 0 -4 -36 -14 Z" fill="{M}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="10" rx="12" ry="6" fill="#E96A7A"/>',
      'confident': f'<path d="M -24 -2 Q 6 10 28 -12" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'thinking':  f'<path d="M -16 0 L 18 -6" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'surprised': f'<ellipse cx="0" cy="0" rx="11" ry="15" fill="{M}" stroke="{L}" stroke-width="4"/>',
      'worried':   f'<path d="M -22 4 Q -11 -6 0 2 Q 11 -6 22 4" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'annoyed':   f'<path d="M -20 2 L 20 -2" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'sad':       f'<path d="M -20 6 Q 0 -8 20 6" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
      'kilig':     f'<path d="M -16 -4 Q 4 10 22 -8" fill="none" stroke="{L}" stroke-width="5" stroke-linecap="round"/>',
    }[kind]


def visemes(c):
    L, M = c['line'], '#5A1E1E'
    return {
      'A': f'<path d="M -28 -12 Q 0 -4 28 -12 Q 24 26 0 28 Q -24 26 -28 -12 Z" fill="{M}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="17" rx="10" ry="5" fill="#E96A7A"/>',
      'E': f'<path d="M -32 -8 Q 0 0 32 -8 Q 24 14 0 16 Q -24 14 -32 -8 Z" fill="{M}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/><path d="M -24 -5 Q 0 2 24 -5 L 22 0 Q 0 5 -22 0 Z" fill="#FFF"/>',
      'O': f'<ellipse cx="0" cy="2" rx="14" ry="17" fill="{M}" stroke="{L}" stroke-width="4"/>',
      'U': f'<ellipse cx="0" cy="0" rx="9" ry="11" fill="{M}" stroke="{L}" stroke-width="4"/>',
      'M': f'<path d="M -20 -2 Q 0 3 20 -2" fill="none" stroke="{L}" stroke-width="6" stroke-linecap="round"/>',
      'F': f'<path d="M -22 -6 Q 0 -1 22 -6 Q 17 10 0 10 Q -17 10 -22 -6 Z" fill="{M}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/><path d="M -17 -5 Q 0 0 17 -5 L 15 -1 Q 0 3 -15 -1 Z" fill="#FFF"/>',
    }


def glasses(c):
    if c.get('glasses') == 'full':
        return (f'<g class="glasses"><rect x="{-EX-30}" y="{EY-22}" width="60" height="44" rx="10" fill="#BFE6FF" fill-opacity="0.15" stroke="#1A1414" stroke-width="6"/>'
                f'<rect x="{EX-30}" y="{EY-22}" width="60" height="44" rx="10" fill="#BFE6FF" fill-opacity="0.15" stroke="#1A1414" stroke-width="6"/>'
                f'<path d="M -12 {EY-6} Q 0 {EY-12} 12 {EY-6} M {-EX-30} {EY-10} L -96 {EY-16} M {EX+30} {EY-10} L 96 {EY-16}" fill="none" stroke="#1A1414" stroke-width="5"/></g>')
    if c.get('glasses') != 'half': return ''
    return (f'<g class="glasses"><path d="M {-EX-24} {EY+2} h 48 v 10 q 0 14 -24 14 q -24 0 -24 -14 Z M {EX-24} {EY+2} h 48 v 10 q 0 14 -24 14 q -24 0 -24 -14 Z" fill="#BFE6FF" fill-opacity="0.15" stroke="#2A2020" stroke-width="4"/>'
            f'<path d="M -14 {EY+4} L 14 {EY+4} M -62 {EY+2} L -90 {EY-6} M 62 {EY+2} L 90 {EY-6}" stroke="#2A2020" stroke-width="4"/></g>')


def body(c, p):
    L, A = c['line'], c['accent']
    S = f'url(#{p}-shirt)'
    t = c['top']; s = ''
    # neck
    s += f'<path d="M -30 -6 L 30 -6 L 32 30 L -32 30 Z" fill="url(#{p}-fur)" stroke="{L}" stroke-width="4"/>'
    if t in ('polo', 'barong'):
        s += f'<path d="M -114 22 Q -128 36 -128 72 L -118 210 Q -116 222 -98 222 L 98 222 Q 116 222 118 210 L 128 72 Q 128 36 114 22 Q 70 4 34 6 L 0 40 L -34 6 Q -70 4 -114 22 Z" fill="{S}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
        if t == 'polo':
            s += f'<path d="M -36 2 L -4 42 L -40 50 L -58 10 Z M 36 2 L 4 42 L 40 50 L 58 10 Z" fill="{c["shirt"][0]}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
            s += f'<path d="M 0 40 L 0 100" stroke="{L}" stroke-width="3"/><circle cx="-6" cy="62" r="4" fill="#FFF" stroke="{L}" stroke-width="2"/><circle cx="-6" cy="86" r="4" fill="#FFF" stroke="{L}" stroke-width="2"/>'
            if c.get('checks'):
                s += ''.join(f'<path d="M {x} 20 L {x} 220" stroke="#FFF" stroke-width="6" opacity="0.18"/>' for x in range(-100, 120, 34))
                s += ''.join(f'<path d="M -120 {y} L 120 {y}" stroke="#1E5A2A" stroke-width="6" opacity="0.18"/>' for y in range(40, 220, 34))
            if c.get('stain'):
                s += '<path d="M 50 150 q 8 -10 18 -2 q 10 -4 12 8 q 6 10 -4 16 q -6 10 -16 4 q -12 2 -12 -10 q -8 -8 2 -16 Z" fill="#8A5A30" opacity="0.55"/><circle cx="90" cy="176" r="4" fill="#8A5A30" opacity="0.5"/>'
        else:  # barong: mandarin-ish open collar, embroidery panel down the front
            s += f'<path d="M -34 6 L 0 40 L 34 6" fill="none" stroke="{L}" stroke-width="4"/>'
            s += f'<path d="M -40 30 Q 0 60 40 30 L 34 200 L -34 200 Z" fill="none" stroke="{A}" stroke-width="3" opacity="0.8"/>'
            s += ''.join(f'<path d="M {sx*10} {y} q {sx*12} -8 {sx*20} 0 q {sx*-8} 8 {sx*-20} 0 Z" fill="none" stroke="{A}" stroke-width="2.5" opacity="0.85"/>' for y in range(60, 200, 26) for sx in (-1, 1))
            s += ''.join(f'<circle cx="0" cy="{y}" r="3.5" fill="{A}"/>' for y in range(54, 200, 26))
    elif t == 'tee':  # crew-neck tee with short sleeves and a small chest print
        s += f'<path d="M -114 22 Q -128 36 -128 72 L -118 210 Q -116 222 -98 222 L 98 222 Q 116 222 118 210 L 128 72 Q 128 36 114 22 Q 70 4 38 4 Q 0 30 -38 4 Q -70 4 -114 22 Z" fill="{S}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
        s += f'<path d="M -38 4 Q 0 30 38 4" fill="none" stroke="{c["shirt"][1]}" stroke-width="8"/>'
        s += f'<path d="M 30 70 l 30 0 l -10 24 l 16 0 l -30 36 l 8 -26 l -16 0 Z" fill="{A}" opacity="0.9"/>'
    elif t == 'cardigan':
        s += f'<path d="M -54 6 L 54 6 L 44 210 L -44 210 Z" fill="{S}" stroke="{L}" stroke-width="3"/>'
        s += f'<path d="M -34 6 Q 0 34 34 6" fill="none" stroke="{L}" stroke-width="3"/>'
        J = f'url(#{p}-jacket)'
        s += f'<path d="M -116 20 Q -130 34 -132 70 L -120 206 Q -118 222 -98 222 L -26 222 L -40 40 L -54 2 Q -96 4 -116 20 Z" fill="{J}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
        s += f'<path d="M 116 20 Q 130 34 132 70 L 120 206 Q 118 222 98 222 L 26 222 L 40 40 L 54 2 Q 96 4 116 20 Z" fill="{J}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
        s += ''.join(f'<circle cx="-32" cy="{y}" r="5" fill="#FFF" stroke="{L}" stroke-width="2"/>' for y in (90, 130, 170))
    if 'lanyard' in c['extra']:
        idc = c.get('id_col', A)
        s += (f'<path d="M -34 10 L -6 128 M 34 10 L 6 128" stroke="{idc}" stroke-width="7" stroke-linecap="round"/>'
              f'<g id="id-card"><rect x="-26" y="122" width="52" height="68" rx="7" fill="#FFF" stroke="{L}" stroke-width="3"/>'
              f'<rect x="-26" y="122" width="52" height="16" rx="5" fill="{idc}"/><circle cx="0" cy="156" r="10" fill="#C9B6A6"/><rect x="-16" y="170" width="32" height="5" rx="2" fill="#9AA0A6"/><rect x="-12" y="179" width="24" height="4" rx="2" fill="#C2C6CC"/></g>')
    return s


def legs(c):
    L = c['line']
    s = f'<path d="M -86 200 L -6 200 L -10 470 L -74 470 Z" fill="{c["pants"]}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
    s += f'<path d="M 6 200 L 86 200 L 74 470 L 10 470 Z" fill="{c["pants"]}" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
    s += f'<path d="M -44 220 L -42 460 M 44 220 L 42 460" stroke="#000" stroke-width="3" opacity="0.2"/>'
    s += f'<rect x="-90" y="196" width="180" height="16" rx="5" fill="#1E1A18" stroke="{L}" stroke-width="3"/><rect x="-12" y="196" width="24" height="16" rx="3" fill="#B8A070" stroke="{L}" stroke-width="2"/>'
    for sg in (-1, 1):
        s += f'<path d="M {sg*80} 462 L {sg*8} 462 L {sg*6} 488 Q {sg*6} 504 {sg*22} 504 L {sg*104} 504 Q {sg*118} 502 {sg*114} 488 Q {sg*104} 468 {sg*80} 462 Z" fill="{c["shoes"]}" stroke="{L}" stroke-width="4"/>'
    s += f'<path d="M -100 492 L -20 492 M 100 492 L 20 492" stroke="#FFF" stroke-width="3" opacity="0.25" stroke-linecap="round"/>'
    if c['shoes'] == '#6B4426':  # worn: scuffs and a crease
        s += '<path d="M -70 476 q 10 -4 18 2 M 60 474 q 12 -2 20 4" stroke="#C9A27A" stroke-width="3" fill="none" opacity="0.7"/>'
    return s


def prop_art(c):
    pr = c['prop']
    if pr == 'cup':  # held upright in the cup poses (forearm total rotation 82 deg): counter-rotate
        return ('<g id="prop-cup"><g transform="translate(-6 22) rotate(-82)">'
                '<path d="M -30 -50 L 30 -50 L 24 40 Q 22 50 12 50 L -12 50 Q -22 50 -24 40 Z" fill="#FFFFFF" stroke="#2A2020" stroke-width="5" stroke-linejoin="round"/>'
                '<rect x="-31" y="-8" width="62" height="30" fill="#C0392B"/><text x="0" y="14" text-anchor="middle" font-family="Arial Black, Arial" font-size="17" fill="#FFF">KAPE</text>'
                '<path d="M 28 -30 Q 52 -28 50 -4 Q 48 18 26 16" fill="none" stroke="#2A2020" stroke-width="7"/><path d="M 28 -30 Q 52 -28 50 -4 Q 48 18 26 16" fill="none" stroke="#FFF" stroke-width="3"/>'
                '<rect x="-34" y="-58" width="68" height="12" rx="5" fill="#E8E0D4" stroke="#2A2020" stroke-width="4"/>'
                '<path class="steam" d="M -10 -70 q -10 -14 0 -28 q 10 -14 0 -28 M 10 -66 q -10 -14 0 -28 q 10 -14 0 -28" fill="none" stroke="#FFF" stroke-width="5" stroke-linecap="round" opacity="0.55"/></g></g>')
    if pr == 'folder':
        return ('<g id="prop-item"><g transform="translate(-40 20) rotate(90)">'
                '<rect x="-56" y="-70" width="112" height="140" rx="8" fill="#2E6FD0" stroke="#14315C" stroke-width="5"/>'
                '<rect x="-46" y="-60" width="92" height="120" rx="4" fill="#FFF" opacity="0.92"/>'
                '<path d="M -36 -40 h 72 M -36 -20 h 60 M -36 0 h 72 M -36 20 h 40" stroke="#5A6470" stroke-width="5"/>'
                '<rect x="-36" y="34" width="50" height="16" rx="3" fill="#F2C94C"/></g></g>')
    if pr == 'note':
        return ('<g id="prop-item"><g transform="translate(-34 26) rotate(80)">'
                '<rect x="-38" y="-38" width="76" height="76" rx="3" fill="#FFD66B" stroke="#8A6A10" stroke-width="3"/>'
                '<path d="M -26 -14 h 52 M -26 4 h 40 M -26 22 h 30" stroke="#6A5010" stroke-width="4"/></g></g>')
    if pr == 'chips':
        return ('<g id="prop-item"><g transform="translate(-40 24) rotate(-96)">'
                '<path d="M -40 -58 L 40 -58 L 46 58 L -46 58 Z" fill="#F2C94C" stroke="#7A5A10" stroke-width="5" stroke-linejoin="round"/>'
                '<path d="M -40 -58 l 8 -10 l 8 10 l 8 -10 l 8 10 l 8 -10 l 8 10 l 8 -10 l 8 10 l 8 -10 l 8 10" fill="#F2C94C" stroke="#7A5A10" stroke-width="4"/>'
                '<rect x="-30" y="-22" width="60" height="36" rx="6" fill="#C0392B"/><text x="0" y="4" text-anchor="middle" font-family="Arial Black" font-size="15" fill="#FFF">CHIPS</text>'
                '<circle cx="-14" cy="34" r="9" fill="#E8A040" stroke="#7A5A10" stroke-width="3"/><circle cx="12" cy="38" r="8" fill="#E8A040" stroke="#7A5A10" stroke-width="3"/></g></g>')
    if pr == 'planner':
        return ('<g id="prop-item"><g transform="translate(-40 20) rotate(90)">'
                '<rect x="-52" y="-68" width="104" height="136" rx="8" fill="#2C3E50" stroke="#0E1A26" stroke-width="5"/>'
                '<rect x="-44" y="-60" width="10" height="120" fill="#F2C94C"/><rect x="-26" y="-48" width="64" height="40" rx="4" fill="#ECF0F1"/>'
                '<path d="M -18 -36 h 48 M -18 -22 h 36" stroke="#2C3E50" stroke-width="4"/>'
                '<rect x="40" y="-30" width="14" height="70" rx="4" fill="#F7E15A" stroke="#7A6A10" stroke-width="3" transform="rotate(12 47 5)"/></g></g>')
    if pr == 'stapler':
        return ('<g id="prop-item"><g transform="translate(-44 22) rotate(82)">'
                '<path d="M -56 10 L 56 10 L 56 26 L -56 26 Z" fill="#2B2B2B" stroke="#000" stroke-width="3"/>'
                '<path d="M -50 10 L -50 -6 Q 0 -22 54 -6 L 54 10 Z" fill="#C0392B" stroke="#5A1010" stroke-width="4"/>'
                '<rect x="-56" y="24" width="112" height="8" rx="3" fill="#888"/></g></g>')
    return ''


def hand_parts(c, p, side):
    L = c['line']; sk = f'url(#{p}-fur)'
    s = (f'<g class="hand-open"><use href="#{p}-hand-open-art"/></g>'
         f'<g class="hand-fist"><use href="#{p}-hand-fist-art"/></g>'
         f'<g class="hand-point"><use href="#{p}-hand-fist-art"/><rect x="-7" y="22" width="15" height="38" rx="7.5" fill="{sk}" stroke="{L}" stroke-width="3"/></g>'
         f'<g class="hand-thumb"><use href="#{p}-hand-fist-art"/><rect x="-26" y="18" width="15" height="34" rx="7.5" fill="{sk}" stroke="{L}" stroke-width="3"/></g>')
    if side == 'r':
        s += ('<g id="prop-phone"><rect x="-100" y="-6" width="90" height="52" rx="8" fill="#111" stroke="#444" stroke-width="4"/>'
              '<rect x="-94" y="0" width="78" height="40" rx="4" fill="#1E3A5A"/>'
              '<rect x="-88" y="8" width="44" height="9" rx="4" fill="#7FC8FF"/><rect x="-88" y="22" width="60" height="9" rx="4" fill="#FFF" opacity="0.8"/></g>')
        s += prop_art(c)
    return s


def arm(c, p, side):
    tr = 'translate(-118 34) scale(-1 1)' if side == 'l' else 'translate(118 34)'
    return (f'<g id="arm-{side}-mount" transform="{tr}"><g id="arm-{side}-upper"><use href="#{p}-arm-upper-art"/>'
            f'<g transform="translate(0 84)"><g id="arm-{side}-fore"><use href="#{p}-arm-fore-art"/>'
            f'<g transform="translate(0 82)"><g id="arm-{side}-hand">{hand_parts(c, p, side)}</g></g></g></g></g></g>')


def defs(c, p):
    f1, f2, f3 = c['skin']; s1, s2 = c['shirt']; h1, h2 = c['haircol']; L = c['line']
    j1, j2 = c.get('jacket', c['shirt'])
    t = c['top']
    if t in ('polo', 'tee'):  # short sleeve, bare forearm
        upper = f'<rect x="-26" y="-20" width="52" height="108" rx="24" fill="url(#{p}-fur)" stroke="{L}" stroke-width="4"/><path d="M -30 -22 L 30 -22 L 32 44 Q 0 52 -32 44 Z" fill="url(#{p}-shirt)" stroke="{L}" stroke-width="4" stroke-linejoin="round"/>'
        fore = f'<rect x="-23" y="-16" width="46" height="96" rx="21" fill="url(#{p}-fur)" stroke="{L}" stroke-width="4"/>'
    else:                # long sleeves (barong: sheer cream, cardigan: knit)
        sl = f'url(#{p}-jacket)' if t == 'cardigan' else f'url(#{p}-shirt)'
        upper = f'<rect x="-26" y="-20" width="52" height="108" rx="24" fill="{sl}" stroke="{L}" stroke-width="4"/>'
        fore = f'<rect x="-24" y="-16" width="48" height="96" rx="22" fill="{sl}" stroke="{L}" stroke-width="4"/><rect x="-23" y="64" width="46" height="14" rx="5" fill="{c["shirt"][0] if t == "cardigan" else c["accent"]}" stroke="{L}" stroke-width="2.5"/>'
    return f'''<defs>
    <radialGradient id="{p}-fur" cx="0.4" cy="0.3" r="0.8"><stop offset="0" stop-color="{f1}"/><stop offset="0.6" stop-color="{f2}"/><stop offset="1" stop-color="{f3}"/></radialGradient>
    <linearGradient id="{p}-shirt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{s1}"/><stop offset="1" stop-color="{s2}"/></linearGradient>
    <linearGradient id="{p}-jacket" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{j1}"/><stop offset="1" stop-color="{j2}"/></linearGradient>
    <linearGradient id="{p}-hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{h1}"/><stop offset="1" stop-color="{h2}"/></linearGradient>
    <g id="{p}-arm-upper-art">{upper}</g>
    <g id="{p}-arm-fore-art">{fore}</g>
    <g id="{p}-hand-open-art"><path d="M -18 -2 Q -22 14 -18 26 L -20 42 Q -20 50 -13 49 Q -8 48 -8 40 L -6 30 L -5 48 Q -4 56 3 55 Q 9 54 8 46 L 7 30 L 11 44 Q 13 51 19 49 Q 25 46 22 39 L 17 22 Q 20 6 16 -2 Z" fill="url(#{p}-fur)" stroke="{L}" stroke-width="3" stroke-linejoin="round"/><path d="M -17 8 Q -30 12 -32 22 Q -33 29 -26 29 Q -20 28 -16 20" fill="url(#{p}-fur)" stroke="{L}" stroke-width="3" stroke-linejoin="round"/></g>
    <g id="{p}-hand-fist-art"><rect x="-21" y="-4" width="42" height="40" rx="18" fill="url(#{p}-fur)" stroke="{L}" stroke-width="3"/><path d="M -10 20 L -10 30 M 2 20 L 2 30" stroke="{L}" stroke-width="2" opacity="0.5"/></g>
  </defs>'''


def build(name):
    c = C[name]; p = name.replace('-', '')[:4]
    exprs = ''.join(f'<g id="expr-{e}" class="expr"><g class="eyes">{eyes(c, p, e)}</g><g class="mouth-rest">{mouth_rest(c, e)}</g></g>\n        ' for e in EXPRS)
    lids = ''.join(f'<g class="lid" data-cx="{x}" data-cy="{EY}"><ellipse cx="{x}" cy="{EY}" rx="21" ry="24" fill="url(#{p}-fur)"/><path d="M {x-19} {EY} Q {x} {EY+7} {x+19} {EY}" fill="none" stroke="{c["line"]}" stroke-width="4" stroke-linecap="round"/></g>' for x in (-EX, EX))
    vis = ''.join(f'<g id="mouth-{k}" class="viseme">{v}</g>' for k, v in visemes(c).items())
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-230 -250 460 770" width="460" height="770" data-character="{name}" data-version="puppet_v001">
  <!-- {name}: 2D puppet rig (front view), puppet_v001, generated by tools/make_puppets.py.
       {c['desc']}. Feet on y=500. Same rig layout as the Pipz puppets. -->
  {defs(c, p)}
  <g id="root">
    <ellipse id="shadow" cx="0" cy="506" rx="118" ry="12" fill="#000" opacity="0.3"/>
    <g id="legs">{legs(c)}</g>
    <g id="torso">
      <g id="body">{body(c, p)}</g>
      <g id="head">
        <g id="head-base">{face_base(c, p)}</g>
        {exprs}<g id="lids">{lids}</g>
        <g id="mouths">{vis}</g>
        {glasses(c)}
      </g>
      {arm(c, p, 'l')}
      {arm(c, p, 'r')}
    </g>
  </g>
</svg>
'''
    rig = {
      'character': name, 'version': 'puppet_v001', 'design_source': c['desc'], 'svg': f'{name}-puppet.svg', 'view': 'front',
      'units': 'character space; feet on y=500, head top about y=-200',
      'pivots': {'root': [0, 500], 'torso': [0, 210], 'head': [0, 8]},
      'eyes': {'lookRange': [6, 4]},
      'expressions': EXPRS,
      'visemes': {'X': 'rest', 'A': 'open', 'E': 'wide', 'O': 'round', 'U': 'small round', 'M': 'closed', 'F': 'lip tuck'},
      'arms_help': 'Each arm is [shoulder, elbow, hand]. l/r = screen sides. hand: open | fist | point | thumb. Cup poses keep elbow - shoulder = 82.',
      'poses': POSES,
    }
    d = os.path.join(ROOT, name, 'puppet'); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, f'{name}-puppet.svg'), 'w', encoding='utf-8').write(svg)
    open(os.path.join(d, f'{name}-rig.json'), 'w', encoding='utf-8').write(json.dumps(rig, indent=2))
    print('wrote', name, len(svg))


for n in (sys.argv[1:] or list(C)):
    build(n)
