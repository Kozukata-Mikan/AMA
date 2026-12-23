"""Rebuild the horizontal AMA Hakumei heading face using fontTools 4.61.
Input is AMA Deck Mincho (Noto Serif CJK JP Bold subset, Adobe, OFL 1.1).
The source, copyright and license are shipped in tactical-map/mincho-subset.css.
The modified font has its own name and carries the same OFL, including in WOFF.
"""
from argparse import ArgumentParser
from base64 import b64decode
from io import BytesIO
from math import hypot
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.svgLib.path import parse_path
from fontTools.ttLib import TTFont

folder = Path(__file__).resolve().parents[1] / 'tactical-map'
source = (folder / 'mincho-subset.css').read_text(encoding='utf8')
original = TTFont(BytesIO(b64decode(source.split('base64,')[1].split(')')[0])))
glyphs = original.getGlyphSet()
cmap = original.getBestCmap()
assert original['head'].unitsPerEm == 1000
family = 'AMA Hakumei'
psname = 'AMAHakumei-Semibold'
credit = 'Derived from Noto Serif CJK JP Bold. © 2017-2024 Adobe (http://www.adobe.com/).'
license_text = source.split('*/')[0].split('\n', 1)[1].strip()

# Original, lining figures. A square foot on 1, flat counters, an open 4,
# clipped terminals, and a common advance for years, ship series and counts.
figures = [
 'M284 758 C110 758 46 641 46 378 C46 115 110 -2 284 -2 C458 -2 522 115 522 378 C522 641 458 758 284 758 Z M284 698 C388 698 405 586 405 378 C405 170 388 58 284 58 C180 58 163 170 163 378 C163 586 180 698 284 698 Z',
 'M82 620 L293 749 H353 V75 L494 61 V10 H89 V61 L239 75 V625 L99 569 Z',
 'M61 604 C89 699 178 758 291 758 C437 758 512 680 512 564 C512 439 418 350 305 245 L162 109 H446 L483 184 H528 L504 10 H51 V73 L210 251 C326 381 394 462 394 565 C394 650 351 698 277 698 C210 698 166 648 159 567 Z',
 'M56 626 C105 721 184 758 292 758 C417 758 492 694 492 590 C492 491 424 431 332 405 C448 389 518 322 518 217 C518 72 409 -2 269 -2 C151 -2 72 49 39 142 L139 177 C159 92 203 58 273 58 C359 58 401 115 401 218 C401 302 356 363 236 363 H173 V426 H216 C329 426 377 489 377 578 C377 661 342 698 279 698 C220 698 179 667 157 592 Z',
 'M322 750 H417 L121 271 H334 V474 L432 509 H443 V271 H547 V194 H443 V74 L517 60 V10 H236 V60 L334 74 V194 H27 V261 Z',
 'M112 743 H484 L467 646 H180 L165 442 C204 462 245 470 292 470 C431 470 519 387 519 242 C519 91 410 -2 260 -2 C145 -2 60 53 37 147 L138 179 C160 92 202 58 267 58 C354 58 403 122 403 237 C403 351 339 402 252 402 C210 402 169 388 128 359 L83 377 Z',
 'M477 709 C280 658 190 548 167 380 C213 427 265 451 321 451 C443 451 520 369 520 231 C520 97 430 -2 288 -2 C134 -2 48 104 48 304 C48 554 201 722 468 762 Z M161 307 C157 129 214 56 290 56 C370 56 406 121 406 229 C406 335 369 387 294 387 C243 387 197 358 161 307 Z',
 'M66 743 H530 V674 C379 439 306 201 285 10 H157 C192 212 285 416 452 645 H131 L88 544 H43 Z',
 'M279 758 C145 758 66 684 66 581 C66 504 109 446 200 397 C91 355 43 283 43 193 C43 74 137 -2 278 -2 C423 -2 524 78 524 202 C524 287 482 352 374 408 C464 453 503 508 503 592 C503 690 413 758 279 758 Z M270 365 C380 311 416 265 416 192 C416 103 355 58 282 58 C202 58 146 107 146 196 C146 264 188 323 270 365 Z M311 438 C205 489 169 534 169 593 C169 656 213 701 281 701 C356 701 402 655 402 591 C402 529 375 479 311 438 Z',
 'M88 51 C285 102 375 212 398 380 C352 333 300 309 244 309 C122 309 45 391 45 529 C45 663 135 762 277 762 C431 762 517 656 517 456 C517 206 364 38 97 -2 Z M404 453 C408 631 351 704 275 704 C195 704 159 639 159 531 C159 425 196 373 271 373 C322 373 368 402 404 453 Z',
]
drawings = {str(i): (568, path) for i, path in enumerate(figures)}
drawings.update({
 '·': (420,'M137 369 L200 453 L283 390 L220 306 Z'),
 '・': (550,'M194 368 L263 460 L356 391 L287 299 Z'),
 '(': (370,'M321 854 C163 710 64 581 64 379 C64 177 163 48 321 -96 L353 -61 C217 86 162 213 162 379 C162 545 217 672 353 819 Z'),
 ')': (370,'M49 -96 C207 48 306 177 306 379 C306 581 207 710 49 854 L17 819 C153 672 208 545 208 379 C208 213 153 86 17 -61 Z'),
 # Match the compact wedge on the kana to the cut of the horizontal stroke.
 '一': (1000,'M50 423 L782 423 L848 491 L875 497 L962 420 L950 380 L68 363 Z'),
 '二': (1000,'M142 685 H710 L769 742 L798 748 L883 677 L872 635 L160 623 Z M45 119 H787 L848 183 L875 189 L968 111 L956 65 L63 55 Z'),
 # Lighter diagonal exits for the high-frequency heading characters.
 '子': (1000,'M129 747 L702 753 L762 794 L798 785 L879 718 L531 529 L562 520 V414 L775 416 L840 477 L877 483 L964 414 L953 366 L562 358 V53 C562 -22 511 -63 382 -72 L356 -9 L228 44 V74 L411 54 Q452 49 452 86 V357 L68 351 L44 407 L452 413 V574 L488 562 L691 693 L156 689 Z'),
 '大': (1000,'M421 831 L559 799 L543 747 L530 557 L767 561 L835 619 L875 624 L961 554 L949 508 L550 501 C608 281 742 136 954 61 L951 35 L868 4 L835 -49 C648 79 555 258 507 421 C441 199 330 58 62 -61 L41 -26 C272 107 372 283 408 498 L66 494 L44 551 L415 557 Z'),
 '上': (1000,'M382 822 L520 793 L501 735 V491 L731 496 L791 554 L825 561 L910 491 L898 444 L501 434 V67 L779 71 L847 134 L884 140 L969 71 L957 22 L59 3 L36 58 L382 65 Z'),
 '用': (1000,'M166 801 L288 763 H776 L819 799 L862 793 L948 724 L907 683 V51 Q907 -54 745 -67 L715 -5 L613 26 V63 L769 50 Q795 49 795 76 V260 L569 256 V3 L459 -23 V254 L250 251 Q210 47 52 -61 L25 -36 Q168 130 166 435 Z M272 708 V537 H459 V708 Z M569 708 V537 H795 V708 Z M272 485 Q273 395 259 309 H459 V485 Z M569 485 V309 H795 V485 Z'),
 'テ': (914,'M159 737 L638 752 L709 795 L798 740 L786 693 L194 674 Z M49 491 L725 509 L784 551 L873 495 L862 450 L534 439 C521 209 410 58 180 -26 L156 13 C343 120 402 273 403 435 L78 425 Z'),
 'ト': (699,'M152 782 L296 754 L280 683 V519 C430 502 569 445 630 371 L575 280 C483 382 382 440 280 466 V19 L170 -10 L170 685 Z'),
 'ニ': (936,'M166 639 L638 650 L705 694 L798 636 L788 587 L199 572 Z M48 187 L741 200 L803 247 L899 188 L884 136 L85 117 Z'),
 'ス': (925,'M109 670 L619 686 L673 727 L775 659 L729 617 C675 488 613 391 550 319 C700 249 823 149 883 58 L786 -12 C714 116 617 221 511 277 C384 150 248 62 54 2 L35 38 C270 146 492 360 603 616 L146 596 Z'),
 'ユ': (949,'M118 615 L623 628 L682 668 L783 597 L742 553 L682 175 L767 176 L820 217 L915 161 L902 112 L80 92 L46 162 L568 172 L623 556 L151 546 Z'),
})
for full,half in zip('（）０１２３４５６７８９','()0123456789'):
    drawings[full] = drawings[half]

def rework(points, cp):
    # Outer CFF contours wind counterclockwise. Move nearly horizontal edges
    # outwards; bring broad, upright stems in a little. Use the contour's
    # local tangent rather than stroking the entire text in the browser.
    closed = points[0][-1] == points[-1][-1]
    points = [points[-1]]+points[1:-1] if closed and len(points)>1 else points
    count = len(points)
    kana = 0x3040 <= cp < 0x3100
    ideograph = 0x3400 <= cp < 0xa000
    def delta(i):
        a,b,c = points[i-1][-1],points[i][-1],points[(i+1)%count][-1]
        x1,y1 = b[0]-a[0],b[1]-a[1]
        x2,y2 = c[0]-b[0],c[1]-b[1]
        l1,l2 = max(1,hypot(x1,y1)),max(1,hypot(x2,y2))
        ax,ay,bx,by = x1/l1,y1/l1,x2/l2,y2/l2
        cx = -3*(ay*abs(ay)+by*abs(by))/max(1,abs(ay)+abs(by))
        cy = -(13 if ideograph else 6)*(ax*abs(ax)+bx*abs(bx))/max(1,abs(ax)+abs(bx))
        return cx,cy
    shift = [delta(i) for i in range(count)]
    def adjust(pt,i):
        u,v = shift[i]
        return (pt[0]+u,pt[1]+v)
    result = []
    for i,seg in enumerate(points):
        a,b,c = points[i-1][-1],seg[-1],points[(i+1)%count][-1]
        # Replace the tip of a triangular Mincho serif with a low two-facet
        # roof. Avoid changing hooks and the long diagonal of a radical.
        x,y = b
        roof = ideograph and 45<a[0]-x<178 and 36<y-a[1]<148 and 23<x-c[0]<105 and 29<y-c[1]<132
        if roof and len(points[(i+1)%count])==1:
            result += [((x+.26*(a[0]-x),y+.34*(a[1]-y)),),
                       ((x+.27*(c[0]-x),y+.46*(c[1]-y)),)]
            continue
        tip = adjust(b,i)
        if len(seg)==3:
            result.append((adjust(seg[0],i-1),adjust(seg[1],i),tip))
        else:
            result.append((tip,))
    # Small optical correction for mixed writing. Keep full boxes for kanji.
    sx,sy = (.971,.94) if ideograph else ((.915,.935) if kana else (1,.986))
    return [[(round(500+(x-500)*sx),round(380+(y-380)*sy)) for x,y in seg] for seg in result]

def make_glyph(cp,name):
    text = chr(cp)
    width = original['hmtx'][name][0]
    if text in drawings:
        width,path = drawings[text]
        pen = T2CharStringPen(width,None)
        parse_path(path,pen)
        return width,pen.getCharString()
    rec = RecordingPen()
    glyphs[name].draw(rec)
    kana = 0x3041<=cp<=0x30ff and width==1000 and cp not in (0x309b,0x309c)
    if kana: width = 943
    pen = T2CharStringPen(width,None)
    for op,args in rec.value:
        if op=='moveTo':
            contour = [args]
        elif op in ('lineTo','curveTo'):
            contour.append(args)
        elif op=='closePath':
            pts = rework(contour,cp)
            for i,seg in enumerate(pts):
                shifted = [(x-29 if kana else x,y) for x,y in seg]
                if not i:pen.moveTo(shifted[-1])
                elif len(seg)==3:pen.curveTo(*shifted)
                else:pen.lineTo(*shifted)
            if len(pts[0])==3:pen.curveTo(*pts[0])
            pen.closePath()
        else: raise RuntimeError(op)
    return width,pen.getCharString()

def build(otf=None):
    mapping = {c: 'uni%04X'%c for c in cmap}
    fb = FontBuilder(1000,isTTF=False)
    fb.setupGlyphOrder(['.notdef',*mapping.values()])
    fb.setupCharacterMap(mapping)
    chars,metrics = {},{}
    for cp,name in [(-1,'.notdef'),*mapping.items()]:
        w,glyph = make_glyph(max(0,cp),cmap.get(cp,'.notdef'))
        metrics[name] = w,0
        chars[name] = glyph
    title = family+' Semibold'
    fb.setupCFF(psname,{'FullName':title,'FamilyName':family,'Weight':'Semibold','Notice':credit.replace('©','Copyright')},chars,{})
    for name,glyph in chars.items():
        box = BoundsPen(None)
        glyph.draw(box)
        metrics[name] = metrics[name][0],round(box.bounds[0]) if box.bounds else 0
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=1151,descent=-286)
    fb.setupNameTable(dict(familyName=family,styleName='Semibold',uniqueFontIdentifier='1.000;AMA;'+psname,
        fullName=title,psName=psname,version='Version 1.000',copyright=credit,
        licenseDescription=license_text,licenseInfoURL='https://openfontlicense.org/'))
    fb.setupOS2(sTypoAscender=880,sTypoDescender=-120,usWinAscent=original['OS/2'].usWinAscent,
                usWinDescent=original['OS/2'].usWinDescent,usWeightClass=650,sxHeight=520,sCapHeight=735)
    fb.setupPost()
    fb.font['head'].created=fb.font['head'].modified=original['head'].modified
    fb.font.recalcTimestamp=False
    if otf:
        fb.save(otf)
    fb.font.flavor='woff'
    fb.save(folder/'hakumei.woff')
    print(family,len(mapping),'codepoints')
if __name__=='__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--otf',type=Path,help='Also emit an installable desktop OTF')
    build(parser.parse_args().otf)
