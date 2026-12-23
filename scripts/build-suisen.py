"""Local heading type for AMA. Build using Python 3.10+ and fontTools.
Design grid 1000 units, down from the em top. All contours are drawn here.
No installed typeface, sampled outlines, image tracing or network input.
"""
from argparse import ArgumentParser
from math import hypot
from pathlib import Path
from fontTools.fontBuilder import FontBuilder
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from suisen_display import PHRASES, word_form
import suisen_groups, suisen_commands, suisen_kana, suisen_roman
import suisen_result, suisen_editor, suisen_focus, suisen_status, suisen_particles
import suisen_parameters, suisen_deck, suisen_phases, suisen_support, suisen_catalog, suisen_notes
from fontTools.pens.areaPen import AreaPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.reverseContourPen import ReverseContourPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.svgLib.path import parse_path

DEST = Path(__file__).resolve().parents[1] / 'tactical-map'


class Outline:
    def __init__(self, char, width, oblique):
        self.char, self.width, self.oblique = char, width, oblique
        self.shapes = []

    def h(self, x1, x2, y, w=43):
        self.line(x1, y, x2, y, w)

    def v(self, x, y1, y2, w=104):
        self.line(x, y1, x, y2, w)

    def line(self, x1, y1, x2, y2, w=50):
        dx, dy = x2-x1, y2-y1
        t = hypot(dx, dy)
        if not t:
            raise ValueError((self.char, x1, y1))
        if self.oblique and w>=79:
            w *= 1.12
        u, v = dy*w/(2*t), -dx*w/(2*t)
        self.poly(x1+u,y1+v,x2+u,y2+v,x2-u,y2-v,x1-u,y1-v)

    def poly(self,*xy):
        assert len(xy)%2==0 and len(xy)>=6, (self.char, xy)
        pen=RecordingPen()
        pen.moveTo(xy[:2])
        for i in range(2,len(xy),2):
            pen.lineTo(xy[i:i+2])
        pen.closePath()
        self.add(pen)

    def path(self,d):
        pen=RecordingPen()
        parse_path(d,pen)
        self.add(pen)

    def add(self,pen):
        # CFF fills with the non-zero rule. Give all overlapping strokes
        # the same direction before flipping from design to font space.
        area=AreaPen(None)
        pen.replay(area)
        if area.value>0:
            rev=RecordingPen()
            pen.replay(ReverseContourPen(rev))
            pen=rev
        self.shapes.append(pen)

    def compile(self):
        width=self.width
        slope=.17 if self.oblique else 0
        scale=.935 if self.oblique else 1
        advance=round(width*(.947 if self.oblique else 1))
        matrix=(scale,0,-slope,-1,500*slope+(advance-width*scale)/2,880)
        pen=T2CharStringPen(advance,None)
        dest=TransformPen(pen,matrix)
        for shape in self.shapes:
            shape.replay(dest)
        return advance,pen.getCharString()


def display(glyph):
    # 編: folded thread, open shoulder, three narrow lower apertures.
    g=glyph('編')
    g.poly(171,42,266,58,116,262,79,242)
    g.poly(71,201,210,325,172,386,44,239)
    g.poly(286,150,372,177,133,466,85,466)
    g.poly(39,465,314,439,317,479,51,531)
    g.poly(277,346,312,336,394,508,322,539)
    g.v(213,484,943,93)
    g.poly(71,596,142,603,60,882,32,879)
    g.poly(292,576,319,569,382,729,318,768)
    g.h(402,954,104,52)
    g.poly(435,212,531,212,531,530,499,699,358,939,325,923,416,674,435,522)
    g.h(458,888,220);g.h(470,928,396)
    g.v(877,198,416,106)
    g.h(494,935,515,39)
    g.h(509,927,689,37)
    g.v(521,505,935,68)
    for x in [654,773]:g.v(x,510,905,43)
    g.poly(863,496,935,496,935,936,852,936,811,878,863,878)
    # 隊: two unequal upright strips, a thin fan and a heavy last sweep.
    g=glyph('隊')
    g.v(124,92,945,102);g.h(74,337,107,48)
    g.poly(258,92,368,83,229,377,189,376)
    g.path('M189 371L232 366Q461 721 201 716L173 655Q358 692 189 371Z')
    g.poly(394,69,438,54,598,226,490,238)
    g.poly(785,45,887,75,715,241,669,241)
    g.h(357,949,239,50)
    g.poly(569,229,688,238,498,386,352,447,335,420,456,344)
    g.path('M533 342L576 312Q803 579 718 884L654 945H505L446 874H610Q715 672 533 342Z')
    g.poly(331,588,485,502,593,399,636,469,500,561,349,621)
    g.poly(283,820,499,680,633,535,668,623,525,733,297,853)
    g.poly(858,325,944,388,742,549,713,527)
    g.poly(681,245,717,237,812,545,958,769,890,861,749,586)
    # Keep 一 unambiguous in names. The fixed heading has its own return stroke.
    g=glyph('一')
    if g.oblique:
        g.poly(32,499,967,399,927,519,32,538)
    else:
        g.poly(36,449,961,449,932,498,36,498)
    g=glyph('覧')
    g.v(133,70,394,102)
    g.h(84,501,89,38);g.h(84,505,385,38)
    g.v(288,94,190,49);g.v(288,283,383,49)
    g.h(157,458,183,33);g.v(425,167,302,84);g.h(157,462,286,33)
    g.poly(609,44,704,73,540,285,507,271)
    g.h(605,950,169,51);g.h(581,906,340,42)
    g.v(224,465,783,68);g.v(773,465,783,121)
    for y in (481,576,669,766):g.h(213,788,y,36)
    g.path('M338 770H459Q408 916 62 961L53 927Q293 868 338 770Z')
    g.poly(546,767,658,767,658,892,863,892,919,803,940,803,923,942,601,942,546,915)
    # 図: the two uprights are deliberately unequal, like the AMA M.
    g=glyph('図')
    g.v(104,76,937,48);g.v(852,76,937,132)
    g.h(80,906,100,48);g.h(80,914,857,48)
    g.poly(227,265,257,246,415,419,327,458)
    g.poly(399,182,435,171,557,361,468,386)
    g.path('M672 208L778 247Q604 624 192 793L172 755Q532 537 672 208Z')
    g.poly(196,476,225,442,510,551,765,692,698,775,464,601)
    g=glyph('鑑')
    g.poly(32,312,196,44,256,44,405,263,326,304,191,133,61,336)
    g.h(102,346,315,41);g.h(52,382,490,46)
    g.v(219,314,869,90)
    g.poly(66,590,100,581,164,765,85,780)
    g.poly(319,557,389,583,297,764,268,753)
    g.poly(41,860,397,797,403,836,61,942)
    g.v(444,90,541,68)
    g.h(414,703,109,40);g.h(422,704,523,40)
    for y in [249,386]:g.h(446,667,y,37)
    g.v(646,231,404,75);g.v(561,113,240,47);g.v(561,398,525,47)
    g.poly(751,47,844,62,727,359,691,343)
    g.h(785,960,227,46);g.h(731,937,465,41)
    g.h(446,917,629,41);g.h(356,967,897,47)
    for i,x in enumerate((461,589,720,870)):g.v(x,610,900,[67,46,46,92][i])
    g=glyph('算')
    for x in [38,497]:
        g.poly(x,237,x+123,36,x+233,65,x+28,261)
        g.h(x+117,x+452,134,42)
        g.poly(x+184,143,x+233,140,x+322,235,x+220,254)
    g.v(211,277,624,63);g.v(783,277,624,118)
    for y in (296,398,496,605):g.h(191,801,y,37)
    g.h(47,952,743,52)
    g.path('M298 605H395V717Q395 890 98 961L82 927Q298 826 298 716Z')
    g.v(695,604,942,113)
    g=glyph('子')
    g.h(131,858,124,53)
    g.poly(680,127,864,97,854,142,517,371,472,359)
    g.poly(435,315,564,349,564,873,500,940,296,940,243,882,435,882)
    g.h(40,966,526,53)
    g=glyph('二')
    g.h(130,870,250,47);g.h(43,957,762,76)
    g=glyph('三')
    g.h(100,901,148);g.h(170,830,484);g.h(50,950,843,75)


def symbols(glyph):
    glyph(' ',310)
    glyph('　',1000)
    g=glyph('·',365);g.poly(108,502,191,421,265,502,176,580)
    g=glyph('・',502);g.poly(170,502,256,420,332,502,244,582)
    g=glyph('.',236);g.poly(64,869,122,748,193,869)
    g=glyph('/',530);g.line(37,944,493,53,43)
    for char in '-−': glyph(char,631).h(38,592,523,43)
    for char in '（(':
        g=glyph(char,355);g.poly(289,60,330,60,146,483,331,925,287,925,47,483)
    for char in '）)':
        g=glyph(char,355);g.poly(66,60,25,60,209,483,24,925,68,925,308,483)
    # The mark in index.html defines the incline, counter and cap ratios.
    g=glyph('A',956)
    g.poly(49,923,463,65,502,65,918,923,792,923,439,201,92,923)
    g.h(0,956,634,32);g.h(268,651,686,23)
    g=glyph('M',1000)
    g.poly(59,923,59,65,88,65,525,770,918,65,947,65,947,923,837,923,837,272,481,923,451,923,105,335,105,923)
    g.h(0,1000,634,32)
    g=glyph('×',740);g.line(91,249,655,809,81);g.line(91,809,655,249,48)
    for c in ':：':
        g=glyph(c,308)
        for y in (362,745):
            g.poly(87,y,151,y-66,222,y,155,y+67)
    g=glyph('1',516)
    g.poly(36,314,326,107,351,107,351,875,225,875,225,238,56,352)
    g.h(57,478,856,42)
    g=glyph('4',646)
    g.poly(357,91,411,91,111,625,609,625,584,673,34,673,34,641)
    g.poly(373,379,495,284,495,883,373,883)
    for i in '069':
        g=glyph(i,619)
        g.path('M303 93Q558 90 558 490Q558 889 303 889L303 848Q430 848 430 490Q430 139 303 139Z' if i=='0' else (
        'M312 392Q560 392 560 639Q560 892 312 892L312 852Q438 852 438 639Q438 432 312 432Z' if i=='6' else
        'M303 93Q566 93 566 398Q566 789 117 907L105 867Q448 704 442 389Q442 137 303 137Z'))
        if i=='0':g.path('M309 93Q58 90 58 490Q58 889 309 889V848Q178 848 178 490Q178 139 309 139Z')
        if i=='6':g.path('M317 392Q180 393 116 496L124 540Q230 427 317 432Z');g.path('M317 892Q55 892 55 585Q55 213 510 87L522 118Q175 274 175 598Q175 851 317 852Z')
        if i=='9':g.path('M308 93Q61 93 61 329Q61 599 293 599Q389 599 468 531L460 480Q402 557 299 557Q172 557 172 331Q172 137 308 137Z')
    g=glyph('2',608)
    g.path('M61 311Q96 100 314 100Q545 100 545 287Q545 409 413 519L130 776H568L531 880H50V829L337 502Q422 402 422 284Q422 146 302 144Q163 144 105 316Z')


def build(fontdir, oblique=False):
    shapes={}
    def glyph(c,width=1000):
        assert len(c)==1 and c not in shapes,c
        shapes[c]=Outline(c,width,oblique)
        return shapes[c]
    display(glyph)
    symbols(glyph)
    for module in (suisen_groups, suisen_commands, suisen_kana, suisen_roman,
                   suisen_result, suisen_editor, suisen_focus, suisen_status, suisen_particles,
                   suisen_parameters, suisen_deck, suisen_phases, suisen_support, suisen_catalog, suisen_notes):
        module.draw(glyph)
    for c in '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ':
        shapes[chr(ord(c)+0xfee0)]=shapes[c]
    family='AMA Shako' if oblique else 'AMA Suisen'
    ps=family.replace(' ','')+'-Regular'
    mapping={ord(c):'uni%04X'%ord(c) for c in sorted(shapes)}
    blank=Outline(' ',1000,oblique)
    chars,metrics={},{}
    for cp,name in [(-1,'.notdef'),*mapping.items()]:
        width,chars[name]=shapes.get(chr(max(cp,0)),blank).compile()
        metrics[name]=width,0
    features=[]
    for i,text in enumerate(PHRASES):
        name='headline%02d'%i
        sources=' '.join(mapping[ord(c)] for c in text)
        features.append(f'  sub {sources} by {name};')
        width,chars[name]=word_form(text,shapes,oblique)
        metrics[name]=width,0
    fb=FontBuilder(1000,isTTF=False)
    fb.setupGlyphOrder(list(chars))
    fb.setupCharacterMap(mapping)
    fb.setupCFF(ps,{'FamilyName':family,'FullName':family,'Weight':'Regular'},chars,{})
    for n,c in chars.items():
        b=BoundsPen(None)
        c.draw(b)
        metrics[n]=metrics[n][0],round(b.bounds[0]) if b.bounds else 0
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=1151,descent=-286)
    fb.setupNameTable(dict(familyName=family,styleName='Regular',fullName=family,psName=ps,
        uniqueFontIdentifier='1.100;AMA;'+ps,version='Version 1.100'))
    fb.setupOS2(sTypoAscender=880,sTypoDescender=-120,usWinAscent=1151,usWinDescent=286,
                usWeightClass=400,sxHeight=520,sCapHeight=815)
    fb.setupPost()
    addOpenTypeFeaturesFromString(fb.font,'languagesystem DFLT dflt; feature ss01 {\n'+'\n'.join(features)+'\n} ss01;')
    fb.font['head'].fontRevision=1.1
    fb.font['head'].created=fb.font['head'].modified=3800000000
    fb.font.recalcTimestamp=False
    if fontdir:
        fb.save(fontdir/(family.replace(' ','-')+'.otf'))
    fb.font.flavor='woff'
    fb.save(DEST/(family.split()[1].lower()+'.woff'))
    print(family,len(mapping),'characters')

if __name__=='__main__':
    arg=ArgumentParser(description=__doc__)
    arg.add_argument('--otf',type=Path,help='Optional existing directory for installable fonts')
    out=arg.parse_args().otf
    for slant in (False,True):build(out,slant)
