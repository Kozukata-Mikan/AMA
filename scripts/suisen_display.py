"""Optional joined forms for fixed headings, activated only on named heading elements.
Small group labels and ship names keep the open unjoined form.
"""
from fontTools.pens.basePen import BasePen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.t2CharStringPen import T2CharStringPen

# Height of the AMA crossbar in the main wordmark, relative to the cap height.
HORIZON = 60 + 880 * 69 / 104
PHRASES = ('編隊一覧','図鑑算子','航空管制盤','支援管制センター','進行','移動',
           '攻撃','部隊','編隊','資料','航空','支援',
           '戦役結果','終局図','編隊陣形','編隊管制','部隊検索','部隊状態一覧',
           '戦役目標','戦闘記録','戦闘一覧','気象予報','地図レイヤー','画質・演出',
           '作戦確認','推演セーブ・再開','作戦エディター','推演ルールブック',
           '図鑑 / 資料編集','編隊一括攻撃','編隊解除の確認','支援管制','推演','作戦','地図','地形','図鑑','検索','画質')


class _Silhouette(BasePen):
    """Sample a local stroke at design precision before clipping the two facets."""
    def __init__(self):
        super().__init__(None)
        self.points = []

    def _moveTo(self,p):
        self.points.append(p)

    def _lineTo(self,p):
        self.points.append(p)

    def _curveToOne(self,b,c,d):
        a=self.points[-1]
        for j in range(1,33):
            t=j/32
            s=1-t
            self.points.append(tuple(s*s*s*x+3*s*s*t*y+3*s*t*t*z+t*t*t*w for x,y,z,w in zip(a,b,c,d)))

    def _closePath(self):
        pass


def _cut(stroke,pen,upper):
    outline=_Silhouette()
    stroke.replay(outline)
    points=outline.points
    y0=HORIZON+(-28 if upper else 22)
    output=[]
    for (x,y),(u,v) in zip(points[-1:]+points[:-1],points):
        before=(y<y0)==upper
        after=(v<y0)==upper
        if before!=after:
            output.append((x+(u-x)*(y0-y)/(v-y),y0))
        if after:
            output.append((u,v))
    if len(output)>2:
        pen.moveTo(output[0])
        for p in output[1:]:
            pen.lineTo(p)
        pen.closePath()


def word_form(text,letters,slant):
    forms=[letters[c] for c in text]
    step=.965 if slant else 1
    width=round(sum(g.width for g in forms)*step)
    pen=T2CharStringPen(width,None)
    x=0
    for g in forms:
        if slant:
            # Two offset planes reveal the background at the optical horizon.
            for top in (True,False):
                dest=TransformPen(pen,(.922,0,-.18,-1,x+(121 if top else 85),880))
                for path in g.shapes:
                    _cut(path,dest,top)
        else:
            # Bring existing cross-strokes onto a common line rather than
            # crossing them at nearly the same height.
            target={'一':473,'編':689,'覧':669,'鑑':629,'算':605,'子':526}.get(g.char)
            if g.char == '一':
                # Short echo of the crossbar, confined to the wordmark.
                pen.moveTo((x+339,880-HORIZON-49))
                pen.lineTo((x+325,880-HORIZON-75))
                pen.lineTo((x+907,880-HORIZON-75))
                pen.lineTo((x+922,880-HORIZON-49))
                pen.closePath()
            for path in g.shapes:
                if target is None:
                    path.replay(TransformPen(pen,(1,0,0,-1,x,880)))
                    continue
                for op,vertices in path.value:
                    def fit(y):
                        # Keep the joints attached, ease the displacement
                        # down to zero near the cap and baseline.
                        k=max(0,min(1,(y-60)/(target-135),(942-y)/(867-target)))
                        return 880-y-(HORIZON-target)*k
                    getattr(pen,op)(*((x+u,fit(v)) for u,v in vertices))
        x+=g.width*step
    if not slant:
        def rule(x0,x1,level,weight):
            y=880-level
            pen.moveTo((x0,y-weight/2));pen.lineTo((x1,y-weight/2))
            pen.lineTo((x1,y+weight/2));pen.lineTo((x0,y+weight/2));pen.closePath()
        rule(-346,width+420,HORIZON,20)
        rule(width-32,width+219,HORIZON+54,19)
    return width,pen.getCharString()
