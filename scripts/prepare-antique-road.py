"""Cuts the films of antique-road.html from the game's recordings.
   python3 scripts/prepare-antique-road.py [name ...]   (no name: everything)
Clean takes in FILMS/page/ win over the pieces below, which crop the screen signs out of the longer films:
   page/road-ID-wide.mp4, page/road-ID-tall.mp4, page/opening-walk-wide.mp4, page/opening-walk-tall.mp4,
   page/place-ID.mp4, page/person-NAME.mp4, page/ride.mp4, page/climb.mp4, page/trailer.mp4"""
import subprocess,sys
from pathlib import Path
FILMS=Path.home()/'Desktop/antique_road_videos/captures/films'; CLEAN=FILMS/'page'
OUT=Path(__file__).resolve().parent.parent/'media/antique-road'; OUT.mkdir(parents=True,exist_ok=True)
SIGNS='crop=1536:864:384:66'          # leaves out the small map, compass and goal
TALL='crop=560:996:500:70'            # around the walking figure
# id: (film, second) of a steady walk towards the place
ROAD=[('rest','rest',8.6),('labyrinth','labyrinth',5.6),('roses','roses',5.2),('church','church',5.4),('acque','acque',12.2),
      ('vermiglia','vermiglia',50.2),('tufara','tufara',31.4),('morgana','morgana',78.6),('brina','brina',4.4),('seat','seat',24.4)]
EACH,FADE=2.6,.5                      # every place holds 2.1 s of the scroll film
PLACES={'rest':[(8,6),(29.5,5),(47.6,4.4),(83,5)],'labyrinth':[(5.4,6),(15.4,4),(57,5),(69,6)],'roses':[(5,6),(40.5,4),(56,5),(80,5),(172,5)],
 'church':[(4.6,7),(62.2,5),(73,5),(96.5,4.6)],'acque':[(11.5,6),(32,6),(121,6),(129,5)],'vermiglia':[(1.5,4),(9,6),(24.5,6),(50.2,6)],
 'tufara':[(27,5),(37.2,6),(72,5),(122,5)],'morgana':[(14,5),(82,7),(106,5),(154.6,5)],'brina':[(2,6),(102,5),(133.5,5),(148.6,5),(166,4)],
 'seat':[(5,3.4),(24.4,6),(64.5,6),(78,5)]}
PEOPLE={'bastiano':('rest',56.1,6.9),'nerina':('morgana',36.1,8.4),'tullia':('vermiglia',138.2,9.2),'ilario':('acque',61.1,6.2),'pero':('vermiglia',82.2,7.2),'viola':('roses',18.2,5.8)}
X=['-c:v','libx264','-preset','slow','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-movflags','+faststart']
A=['-c:a','aac','-b:a','112k','-ar','48000','-ac','2']
def ff(*a): subprocess.run(['nice','-n','15','ffmpeg','-v','error','-y','-threads','4',*map(str,a)],check=True,stdin=subprocess.DEVNULL)
def still(video,name,at=0,wide=1600,q=3):
    png=OUT/'_.png'; ff('-ss',at,'-i',video,'-frames:v',1,png); subprocess.run(['cwebp','-quiet','-q','80','-resize',str(wide),'0',str(png),'-o',str(OUT/(name+'.webp'))],check=True); png.unlink()
def join(pieces,size,name,fade,sound,crf,gop=None):
    """pieces: (file, start, length, filter). Dissolves pictures and sound over `fade` seconds."""
    src,g,at=[],[],0
    for i,(f,s,l,v) in enumerate(pieces):
        src+=['-ss',s,'-t',l,'-i',f]; g.append(f"[{i}:v]{v+',' if v else ''}scale={size}:flags=lanczos,fps=30,setsar=1,settb=1/30,setpts=PTS-STARTPTS[v{i}]")
        if sound:g.append(f"[{i}:a]aresample=48000,asetpts=PTS-STARTPTS[a{i}]")
    v,a='v0','a0'
    for i in range(1,len(pieces)):
        at+=pieces[i-1][2]-fade; g.append(f"[{v}][v{i}]xfade=transition=fade:duration={fade}:offset={at:.3f}[w{i}]"); v=f'w{i}'
        if sound:g.append(f"[{a}][a{i}]acrossfade=d={fade}[b{i}]"); a=f'b{i}'
    total=at+pieces[-1][2]; end=['-map',f'[{v}]']
    if sound:g.append(f"[{a}]afade=t=in:d=0.3,afade=t=out:st={total-.7:.3f}:d=0.7[snd]"); end+=['-map','[snd]',*A]
    else:end+=['-an']
    key=['-g',gop,'-keyint_min',gop,'-sc_threshold',0,'-bf',0] if gop else []
    ff(*src,'-filter_complex',';'.join(g),*end,*X,'-crf',crf,*key,OUT/(name+'.mp4')); print(name,round((OUT/(name+'.mp4')).stat().st_size/1e6,1),'MB',round(total,1),'s',flush=True)
def web(n): return FILMS/f'{n}-web.mp4' if (FILMS/f'{n}-web.mp4').exists() else FILMS/f'{n}.mp4'
def road(shape):
    size,crop={'wide':('1600:900',SIGNS),'tall':('720:1280',TALL)}[shape]; P=[]
    for id,film,at in ROAD:
        f=CLEAN/f'road-{id}-{shape}.mp4'; c=crop
        if shape=='tall' and id=='morgana':c='crop=560:996:760:70'
        if shape=='tall' and id=='seat':c='crop=560:996:560:70'
        P.append((f,.6,EACH,'') if f.exists() else (web(film),at,EACH,c))
    join(P,size,f'road-{shape}',FADE,False,28 if shape=='wide' else 28,8)
    for i,(id,_,_) in enumerate(ROAD): still(OUT/f'road-{shape}.mp4',f'road-{id}-{shape}',i*(EACH-FADE)+1.2,1600 if shape=='wide' else 720)
def opening(shape):
    f=CLEAN/f'opening-walk-{shape}.mp4'; size,crop={'wide':('1600:900',SIGNS),'tall':('720:1280',TALL)}[shape]
    P=[(f,0,15,'')] if f.exists() else [(web('rest'),8.2,11,crop)]
    join(P,size,f'opening-{shape}',.6,False,25); still(OUT/f'opening-{shape}.mp4',f'opening-{shape}',.1,1920 if shape=='wide' else 720)
def place(id):
    f=CLEAN/f'place-{id}.mp4'
    if f.exists(): ff('-i',f,'-vf','scale=1280:720:flags=lanczos,fps=30',*X,'-crf',24,*A,OUT/f'{id}.mp4')
    else: join([(web(id),s,l,SIGNS) for s,l in PLACES[id]],'1280:720',id,.5,True,24)
    still(OUT/f'{id}.mp4',id,1.5,1280)
def person(n):
    f=CLEAN/f'person-{n}.mp4'; film,s,l=PEOPLE[n]
    crop={'pero':'crop=1200:675:360:130','viola':'crop=1040:585:480:120','nerina':'crop=1040:585:480:250'}.get(n,'crop=1200:675:360:180')
    join([(f,0,l,'') if f.exists() else (web(film),s,l,crop)],'960:540','person-'+n,.4,True,24); still(OUT/f'person-{n}.mp4','person-'+n,2,960)
def ride():
    f=CLEAN/'ride.mp4'; join([(f,0,10,'')] if f.exists() else [(web('horse'),41.8,7,SIGNS),(web('horse'),97.5,5.5,SIGNS)],'1280:720','ride',.5,True,24); still(OUT/'ride.mp4','ride',2,1280)
def climb():
    f=CLEAN/'climb.mp4'; join([(f,0,10,'')] if f.exists() else [(web('moves'),6.5,7.5,SIGNS),(web('moves'),38.5,6,SIGNS)],'1280:720','climb',.5,True,24); still(OUT/'climb.mp4','climb',3,1280)
def trailer():
    f=CLEAN/'trailer.mp4'
    if not f.exists(): print('no trailer yet'); return
    # Two passes to a set size: a file over 100 MB can't go to GitHub.
    for name,size,rate in (('trailer','1920:1080','3900k'),('trailer-small','1280:720','1650k')):
        for n in (1,2):
            ff('-i',f,'-vf',f'scale={size}:flags=lanczos,fps=30',*X,'-b:v',rate,'-maxrate','9M','-bufsize','18M','-pass',n,'-passlogfile',f'/tmp/{name}-pass',*(['-an','-f','mp4','/dev/null'] if n==1 else [*A,OUT/f'{name}.mp4']))
        print(name,round((OUT/f'{name}.mp4').stat().st_size/1e6,1),'MB',flush=True)
JOBS={'road-wide':lambda:road('wide'),'road-tall':lambda:road('tall'),'opening-wide':lambda:opening('wide'),'opening-tall':lambda:opening('tall'),'ride':ride,'climb':climb,'trailer':trailer,
 **{i:(lambda i=i:place(i)) for i in PLACES},**{'person-'+n:(lambda n=n:person(n)) for n in PEOPLE}}
for n in (sys.argv[1:] or JOBS): JOBS[n]()
