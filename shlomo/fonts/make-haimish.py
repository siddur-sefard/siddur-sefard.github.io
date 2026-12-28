# Haimish = Vilna Sofer (Sofer Books, from Culmus' Drugulin CLM; GPL 2 with font exception) with the curled lamed of the old siddurim, drawn new.
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates
from fontTools import subset
import array
RED=[(80,1060,1),(80,1318,0),(355,1318,1),(470,1318,0),(592,1262,1),(660,1231,0),(700,1231,1),(716,1300,0),(782,1322,1),(828,1336,0),(884,1284,1),(838,1272,0),(824,1206,1),(806,1128,0),(738,1122,1),(692,1118,0),(600,1168,1),(462,1262,0),(352,1262,1),(192,1262,0),(180,1120,1),(178,1024,0),(262,1024,1)]
def cut(f,name,bold,dx=0):
    g=f['glyf'][name]; P=[(x,y,o&1) for (x,y),o in zip(g.coordinates,g.flags)]; e=g.endPtsOfContours
    k=max(range(len(e)),key=lambda i:max(p[1] for p in P[(e[i-1]+1 if i else 0):e[i]+1])); a=e[k-1]+1 if k else 0; C=P[a:e[k]+1]
    roof=[i for i,p in enumerate(C) if p[2] and p[0]>500 and 1000<p[1]<1060][0]; T=C[roof][1]           # right end of the roof
    left=[i for i,p in enumerate(C) if p[2] and p[0]<200 and 700<p[1]<1000][-1]                          # left side, below the roof
    X0=C[left][0]; W=max(p[0] for p in C if p[1]<1000)-X0
    body=[]; i=roof
    while True:
        body.append(C[i]); 
        if i==left: break
        i=(i+1)%len(C)
    s=W/760; N=[]
    for x,y,o in RED: N.append((round(X0+(x-80)*s),round(T+(y-1024)),o))
    if bold: # thicker swash: move the inner edge
        N=[(x,y-(26 if 13<=j<=18 else 0),o) if j>=15 else (x,y,o) for j,(x,y,o) in enumerate(N)]; N=[(x+(26 if j in(19,20,21,22) else 0),y,o) for j,(x,y,o) in enumerate(N)]
    new=body+N; Q=P[:a]+new+P[e[k]+1:]; d=len(new)-len(C)
    g.coordinates=GlyphCoordinates([(x,y) for x,y,_ in Q]); g.flags=array.array('B',[o for *_,o in Q]); g.endPtsOfContours=[v+(d if j>=k else 0) for j,v in enumerate(e)]
    g.program.fromBytecode(b'') if hasattr(g,'program') else None; g.recalcBounds(f['glyf'])
if __name__=='__main__':
    for src,w in(('VilnaSofer.ttf',400),('VilnaSofer-Bold.ttf',700)):
        f=TTFont(src); c=f.getBestCmap(); names=[c[0x5dc]]+[c[u] for u in(0xfb3c,) if u in c]
        extra=[n for n in f.getGlyphOrder() if 'lamed' in n.lower()]; print(src,names,extra)
        for n in dict.fromkeys(names+[x for x in extra if 'alef' not in x.lower()]):
            g=f['glyf'][n]
            if g.isComposite(): print(' composite',n,[(q.glyphName,q.x,q.y) for q in g.components]); continue
            if g.numberOfContours<1: continue
            try: cut(f,n,w==700)
            except Exception as e: print(' skip',n,repr(e))
        for t in('fpgm','prep','cvt '): 
            if t in f: del f[t]
        for g in f['glyf'].glyphs.values():
            if hasattr(g,'data'): g.expand(f['glyf'])
            if hasattr(g,'program'): g.program.fromBytecode(b'')
        for n in f['name'].names:
            r={1:'Haimish',2:'Bold' if w==700 else 'Regular',3:f'Haimish-{w}',4:'Haimish'+(' Bold' if w==700 else ''),6:'Haimish-'+('Bold' if w==700 else 'Regular'),16:'Haimish',17:'Bold' if w==700 else 'Regular'}.get(n.nameID)
            if r: f['name'].setName(r,n.nameID,n.platformID,n.platEncID,n.langID)
        f.save(f'Haimish-{w}.ttf')
