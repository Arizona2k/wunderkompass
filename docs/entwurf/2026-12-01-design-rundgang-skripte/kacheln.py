import sys
from PIL import Image
# kacheln.py bild.png hoehe spalten -> bild-k1.png, bild-k2.png ...
p=sys.argv[1]; H=int(sys.argv[2]); C=int(sys.argv[3])
im=Image.open(p); w,h=im.size
teile=[im.crop((0,y,w,min(y+H,h))) for y in range(0,h,H)]
for k in range(0,len(teile),C):
    grp=teile[k:k+C]
    out=Image.new('RGB',(len(grp)*(w+12)-12,H),(255,0,255))
    for i,t in enumerate(grp): out.paste(t,(i*(w+12),0))
    name=p[:-4]+f'-k{k//C+1}.png'; out.save(name); print(name, out.size)
print('hoehe', h)
