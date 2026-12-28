"""Makes "Siddur Stam" from Sofer Stam Ashkenaz (Culmus letters by Yoram Gnat, marks by Sofer; GPL-2 with the font exception).
Changes: letters 6% narrower, a shorter lamed, a pe that stands on the line. Usage: make-siddur-stam.py in.ttf out.woff2"""
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables as ot
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
X=.94; FOOT=.28; LEG=.27; GAP=85
f=TTFont(sys.argv[1]); gs=f.getGlyphSet(); cm=f.getBestCmap(); rev={}
for c,n in cm.items(): rev.setdefault(n,set()).add(c)
box=lambda n:(lambda p:(gs[n].draw(p),p.bounds)[1])(BoundsPen(gs))
cap=box(cm[0x5dd])[3]
kind=lambda n,cs:bool(rev.get(n,set())&cs)
new={}
for n in f.getGlyphOrder():
    r=DecomposingRecordingPen(gs); gs[n].draw(r); b=box(n)
    lam=kind(n,{0x5dc,0xfb3c}); pe=kind(n,{0x5e4,0xfb44,0xfb4e}) and b and b[1]<-10
    def m(p):
        x,y=p
        if lam and y>cap: y=cap+(y-cap)*.72
        if pe: y=(y-b[1])*b[3]/(b[3]-b[1])
        return (round(x*X),round(y))
    g=TTGlyphPen(None)
    for op,a in r.value: getattr(g,op)(*[None if p is None else m(p) for p in a])
    new[n]=g.glyph()
for n,g in new.items():
    f['glyf'][n]=g; g.recalcBounds(f['glyf']); w,_=f['hmtx'][n]; f['hmtx'][n]=(round(w*X),getattr(g,'xMin',0) or 0)
# U+E000: the last he of the Shem, its roof drawn out over a small alef-dalet-nun-yud, as printed in siddurim
def contours(n,m):
    r=DecomposingRecordingPen(gs); gs[n].draw(r)
    return [(o,[None if q is None else m(q) for q in a]) for o,a in r.value]
x0,_,x1,_=box(cm[0x5d4]); mid=x0+(x1-x0)*.55; K=.555; flat=lambda y:min(y,cap)
small=[]; pen=0
for c in (0x5d9,0x5e0,0x5d3,0x5d0):  # left to right
    b=box(cm[c]); small.append((cm[c],pen-b[0]*.94)); pen+=(b[2]-b[0])*.94+125
W=(pen-125)*K; foot=x0+(x1-x0)*FOOT; D=W+GAP*2-(x1-(x1-x0)*LEG-foot)
g=TTGlyphPen(None)
for o,a in contours(cm[0x5d4],lambda q:(round((q[0]+(D if q[0]>mid else 0))*X),round(q[1]))): getattr(g,o)(*a)
for n,dx in small:
    for o,a in contours(n,lambda q:(round((foot+GAP+(q[0]*.94+dx)*K)*X),round(flat(q[1])*K))): getattr(g,o)(*a)
w=f['hmtx'][cm[0x5d4]][0]; order=f.getGlyphOrder()+['shemhe']; f.setGlyphOrder(order)
f['glyf'].glyphOrder=order; f['glyf']['shemhe']=he=g.glyph(); he.recalcBounds(f['glyf']); f['hmtx']['shemhe']=(round(w+D*X),he.xMin)
for t in f['cmap'].tables:
    if t.isUnicode(): t.cmap[0xe000]='shemhe'
seen=set()
def walk(o):
    if id(o) in seen: return
    seen.add(id(o))
    if isinstance(o,(list,tuple)): [walk(x) for x in o]; return
    if isinstance(o,dict): [walk(x) for x in o.values()]; return
    if not hasattr(o,'__dict__'): return
    for k in('XCoordinate','XPlacement','XAdvance'):
        if isinstance(o.__dict__.get(k),(int,float)): o.__dict__[k]=round(o.__dict__[k]*X)
    [walk(x) for x in list(o.__dict__.values())]
if 'GPOS' in f:
    f['GPOS'].ensureDecompiled(recurse=True)
    for l in f['GPOS'].table.LookupList.Lookup:  # the vowels under pe come up with it
        for t in l.SubTable:
            t=getattr(t,'ExtSubTable',t)
            if isinstance(t,ot.MarkBasePos):
                kaf=[r for n,r in zip(t.BaseCoverage.glyphs,t.BaseArray.BaseRecord) if n==cm[0x5db]]
                KAF=min([a.YCoordinate for a in kaf[0].BaseAnchor if a],default=0) if kaf else 0
                for n,r in zip(t.BaseCoverage.glyphs,t.BaseArray.BaseRecord):
                    if kind(n,{0x5e4,0xfb44,0xfb4e}):
                        for a in r.BaseAnchor:
                            if a and a.YCoordinate<0: a.YCoordinate=round(KAF)
    walk(f['GPOS'].table)
for t in('fpgm','prep','cvt ','gasp','DSIG','FFTM'):
    if t in f: del f[t]
for r in f['name'].names:
    if r.nameID in(1,3,4,6,16): f['name'].setName('SiddurStam' if r.nameID==6 else 'Siddur Stam',r.nameID,r.platformID,r.platEncID,r.langID)
# only letters and vowels: the hundreds of trop rules slow a phone down badly
from fontTools import subset
o=subset.Options(); o.layout_features=['*']; o.name_IDs=['*']; o.notdef_outline=True
q=subset.Subsetter(o); q.populate(unicodes=[0x20,0xa0,0x21,0x22,0x27,0x28,0x29,0x2c,0x2d,0x2e,0x3a,0x3b,0x3f,0x25cc,0xe000,*range(0x5b0,0x5c8),*range(0x5d0,0x5f5),*range(0x200c,0x2011),*range(0xfb1d,0xfb50)]); q.subset(f)
if sys.argv[2].endswith('2'): f.flavor='woff2'
f.save(sys.argv[2]); print('cap/em',cap/f['head'].unitsPerEm)
