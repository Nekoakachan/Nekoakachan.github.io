#!/usr/bin/env python3
"""Tạo lại các trang riêng của từng mục (co-ban.html, linkage.html...) và sitemap.xml từ index.html.
Chạy ở thư mục gốc của repo mỗi khi thêm, bớt video trong index.html:  python3 cong-cu/tao-trang.py
Các trang này để Google đọc và để gửi link; địa chỉ có ?bai=<mã video> thì chuyển thẳng vào đúng bài trên web."""
import html,re
G='https://nekoakachan.github.io/';s=open('index.html',encoding='utf-8').read()
def doan(k):
    a=s.find(f'class="page" id="{k}"');return s[a:s.find('class="page"',a+20)]
def the(z):
    ra=[]
    for c in re.findall(r'<button[^>]*class="video-card".*?</button>',z,flags=re.S):
        ten=re.search(r'<h3>(.*?)</h3>',c,re.S) or re.search(r'data-video-title="([^"]*)"',c)
        phu=re.search(r'</h3><span[^>]*>(.*?)</span>',c,re.S);phu=phu[1] if phu else ''
        gio=re.search(r'(?:00:)?0?(\d+:\d\d(?::\d\d)?)$',phu);phu=gio[1] if gio else (phu if phu.startswith('Bài') else '')
        ra.append((re.search(r'/vi/([\w-]{11})/',c)[1],html.unescape(ten[1]).strip(),phu))
    return ra
# tệp, mục trong index.html, tên, mô tả, nút chính
MUC=[
('co-ban','basic','Hướng dẫn quay bút cơ bản','Học quay bút từ con số 0 cùng Neko: ThumbAround, Charge, Sonic, Fingerpass và chiều Reverse, xếp thành 7 bài học lần lượt, xem miễn phí.','Học từ Bài 1'),
('nang-cao','advanced','Hướng dẫn quay bút nâng cao','Các kỹ thuật quay bút nâng cao có video hướng dẫn từng bước: Twisted Sonic, Devil Around, PowerPass, Fingerless ThumbAround và nhiều trick khác.','Mở phần nâng cao'),
('linkage','linkage','Linkage quay bút dễ và nâng cao','Hướng dẫn linkage và combo quay bút, chia sẵn phần dễ cho người mới và phần nâng cao cho người muốn lên trình.','Mở phần linkage'),
('lam-but','mods','Tự làm bút quay, pen mod','Video hướng dẫn tự làm bút quay và pen mod từng kiểu một.','Mở phần làm bút'),
('review-but','review','Review bút quay','Neko đánh giá các cây bút quay và mod: thân bút, tầm giá dưới 70 nghìn, đồ của Junierpenshop và nhiều cây khác.','Mở phần review'),
('kinh-nghiem','experience','Kinh nghiệm tập quay bút','Vì sao xem hướng dẫn mà vẫn không quay được, cách đặt tay, có cần mua bút đắt không, và nhiều kinh nghiệm tập quay bút khác của Neko.','Mở phần kinh nghiệm'),
('talkshow','dna','DNA Talkshow quay bút','Các tập talkshow của nhóm DNA: cách tập combo, gọi tên phong cách và những chuyện trong cộng đồng quay bút Việt Nam.','Mở talkshow'),
('quay-cung-dna','playdna','Quay chơi cùng DNA','Clip quay bút của nhóm DNA, những màn phối hợp và phong cách riêng của từng thành viên.','Mở phần DNA'),
('quay-cung-neko','playneko','Quay chơi cùng Neko','Những clip quay bút thư giãn, thử combo và phong cách của Neko.','Mở clip của Neko'),
('hoi-dap','faq','Hỏi đáp quay bút','Giải đáp cho người mới quay bút: bắt đầu từ trick nào, chọn bút thế nào, mỗi ngày tập bao lâu, bút rơi hoài thì làm sao.','Mở phần hỏi đáp'),
]
e=html.escape
def trang(tep,k,ten,mota,nut):
    z=doan(k)
    if k=='linkage':
        i=z.find('data-panel="easy"');a,b=z[:i],z[i:]
        nhom=[('Linkage dễ',the(b)),('Linkage nâng cao',the(a))]
    elif k=='faq':nhom=[]
    else:nhom=[('',the(z))]
    than=''
    for t,ds in nhom:
        if t:than+=f'<h2>{t}</h2>\n'
        than+='<div class="ds">\n'+'\n'.join(f'<a href="./?bai={m}"><img src="https://i.ytimg.com/vi/{m}/mqdefault.jpg" alt="" width="320" height="180" loading="lazy"><span><b>{e(n)}</b>{f"<small>{e(p)}</small>" if p else ""}</span></a>' for m,n,p in ds)+'\n</div>\n'
    if k=='faq':
        for q,a in re.findall(r'<details><summary>(.*?)</summary><p>(.*?)</p>',z[z.find('id="faq-list"'):z.find('id="faq-adv"')],flags=re.S):
            than+=f'<section><h2>{q}</h2><p>{a}</p></section>\n'
    khac=''.join(f'<a href="./{t}.html">{e(n)}</a>' for t,_,n,_,_ in MUC if t!=tep)
    return f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><!-- Trang này do cong-cu/tao-trang.py tạo ra, đừng sửa tay. -->
<script>(function(){{var b=new URLSearchParams(location.search).get('bai');if(b&&/^[\\w-]{{11}}$/.test(b))location.replace('./?bai='+b)}})()</script>
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(ten)} | Neko</title>
<meta name="description" content="{e(mota)}"><link rel="canonical" href="{G}{tep}.html">
<meta property="og:type" content="website"><meta property="og:site_name" content="NekoOkenAkachan"><meta property="og:locale" content="vi_VN"><meta property="og:url" content="{G}{tep}.html"><meta property="og:title" content="{e(ten)}"><meta property="og:description" content="{e(mota)}"><meta property="og:image" content="{G}anh/chia-se/{tep}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48"><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2"><link rel="manifest" href="/manifest.webmanifest"><script src="./theme.js?v=8"></script>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap"><link rel="stylesheet" href="./neko.css?v=21"><link rel="stylesheet" href="./trang-muc.css?v=1"></head>
<body class="trang-muc"><header><div class="nav"><a class="brand" href="./">NEKOOKENAKACHAN</a><button class="theme" type="button" data-theme-btn></button></div></header>
<main><div class="dau"><h1>{e(ten)}</h1><p>{e(mota)}</p><a class="mo" href="./#{k}">{e(nut)} →</a></div>
{than}<nav class="khac" aria-label="Mục khác"><h2>Xem thêm</h2><div>{khac}</div></nav></main>
<footer>© NEKOOKENAKACHAN · <a href="https://youtube.com/@nekookenakachan">YouTube</a></footer></body></html>
'''
if __name__=='__main__':
    for m in MUC:open(m[0]+'.html','w',encoding='utf-8').write(trang(*m))
    tep=['']+[m[0]+'.html' for m in MUC]+['tap-trick.html','guitar.html','ukulele.html','piano.html','trong.html','luyen-dan.html','kien-thuc.html','noi-hop-am.html','tach-nhac.html','moc-len.html']
    open('sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{G}{t}</loc></url>\n' for t in tep)+'</urlset>\n')
    print(len(MUC),'trang')
