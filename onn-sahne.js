/* ---------------------------------------------------------------------------
   ONN Agency giriş sahnesi: düz, geometrik, iki boyutlu.
   Üç renk yüzeyi (turkuaz, siyah, beyaz) üstünde aynı parçalar biçim değiştirir:
   sembol → iki daire (tanışma) → çizgiler (tasarım) → kod satırları (geliştirme) → sayfa (teslim) → logo.
   onnSahne({stage, canvas, reduce}) -> { ciz(q, zaman), boyut() }     q: 0..1
--------------------------------------------------------------------------- */
const ONN_SEMBOL="M875.29 336.56L912.43 336.56C948.84 336.56 994.43 375.4 994.43 418.56L994.43 755.31L850.79 755.31L567.44 467.97C546.86 447.1 519.69 429.69 477.26 429.69C410.65 429.69 356.52 478.24 356.52 545.46C356.52 610.06 407.93 660.75 470.33 660.75C525.47 660.75 577.23 613.38 577.23 565.68L577.23 501.02L666.28 591.32C669.62 659.49 604.71 761.31 467.07 761.31C356.34 761.31 253.14 662.53 253.14 545.94C253.14 420.39 360.43 328.7 485.14 328.7C558.96 328.7 619.15 369.74 650.09 401.12L875.29 629.49Z";
const ONN_HARF=["M297.0 909.0C288.3 908.3 280.3 905.5 273.1 900.8C270.2 898.8 263.4 892.0 261.2 888.6C249.4 870.7 254.9 845.4 273.4 832.9C279.1 829.1 283.9 827.1 291.5 825.4C295.4 824.6 306.7 824.6 310.5 825.5C315.7 826.6 316.8 827.0 320.7 828.6C333.0 833.6 342.3 845.0 345.2 858.3C346.5 864.4 345.5 876.5 343.4 880.9C343.2 881.2 342.8 882.1 342.5 882.8C334.0 900.7 316.8 910.6 297.0 909.0ZM307.3 886.3C313.0 884.5 316.4 882.2 319.0 878.3C329.9 862.2 315.7 843.0 295.6 846.8C279.4 849.9 273.1 869.2 284.5 880.9C289.9 886.3 299.9 888.7 307.3 886.3Z", "M353.3 904.7C352.8 903.7 352.9 828.6 353.4 828.1C354.0 827.5 374.1 827.5 374.6 828.1C374.8 828.3 374.9 829.5 374.8 830.9C374.7 833.8 375.0 834.1 376.5 832.6C382.7 826.2 396.8 824.0 407.0 827.7C417.5 831.6 423.8 839.1 426.6 851.2C427.1 853.6 427.2 855.7 427.2 879.5L427.2 905.2L416.7 905.3C407.4 905.3 406.1 905.3 405.8 904.8C405.5 904.4 405.4 898.4 405.4 882.6C405.3 856.1 405.2 855.2 401.2 850.8C395.0 843.8 381.9 845.2 377.2 853.3C375.0 857.2 375.0 856.4 375.0 881.7C375.0 896.8 374.8 904.6 374.6 904.9C373.9 905.7 353.8 905.5 353.3 904.7Z", "M437.9 904.8C437.2 904.2 437.0 828.9 437.7 828.1C438.1 827.6 457.3 827.4 458.5 827.9C458.9 828.0 459.0 828.6 459.0 830.7C459.0 833.4 459.4 834.0 460.3 832.8C461.3 831.6 467.0 828.3 469.2 827.7C474.3 826.1 475.2 826.0 480.2 826.0C497.9 826.0 509.4 836.0 512.4 854.0C512.9 857.1 512.8 904.3 512.3 904.9C511.9 905.4 492.4 905.6 491.2 905.1C490.7 904.9 490.7 902.7 490.7 883.4C490.7 856.3 490.5 855.2 486.0 850.7C479.5 844.0 466.8 845.2 461.7 852.9C459.2 856.7 459.2 856.1 459.1 881.8C459.0 899.3 458.9 904.9 458.6 905.1C457.7 905.6 438.4 905.4 437.9 904.8Z", "M554.5 906.1C527.6 903.2 512.2 871.8 525.5 846.7C532.1 834.3 544.8 826.3 558.1 826.3C566.0 826.3 573.1 828.8 578.0 833.2C581.1 836.0 581.2 836.0 581.5 831.9L581.8 828.5L591.7 828.4L601.6 828.3L601.8 829.1C601.9 829.5 602.0 846.6 602.0 867.1C602.0 902.2 602.0 904.3 601.4 904.6C601.1 904.7 596.5 904.8 591.2 904.7L581.5 904.5L581.4 900.8C581.3 896.4 581.0 896.1 579.0 898.2C573.6 903.8 563.4 907.1 554.5 906.1ZM565.8 886.0C580.9 883.6 587.3 862.7 576.4 851.7C566.7 842.0 550.1 844.7 544.3 856.9C537.1 872.0 549.4 888.6 565.8 886.0Z", "M641.3 935.7C629.6 934.8 621.4 931.2 613.4 923.5C609.2 919.5 608.9 920.7 617.1 912.6C621.0 908.8 624.3 905.7 624.5 905.7C624.8 905.7 625.3 906.2 625.8 906.8C632.2 915.3 646.1 918.5 655.6 913.7C662.3 910.5 667.0 902.8 667.0 895.2C667.0 892.9 666.8 892.9 664.8 894.9C659.6 899.9 653.6 902.0 644.1 902.0C620.6 902.0 604.3 880.0 609.5 855.3C615.1 829.0 646.9 817.1 665.2 834.4C666.9 836.1 667.1 835.8 667.1 831.8C667.2 830.1 667.3 828.6 667.4 828.5C667.7 828.2 686.9 828.2 687.3 828.5C687.8 828.8 687.8 894.1 687.3 898.3C684.7 922.0 665.6 937.5 641.3 935.7ZM652.2 883.3C661.4 881.7 667.0 875.0 667.3 865.2C667.5 858.7 666.0 854.5 662.2 851.0C651.0 840.7 633.8 845.5 630.2 859.8C626.6 873.7 638.1 885.8 652.2 883.3Z", "M725.8 905.5C698.7 900.1 685.6 866.9 701.4 843.5C719.1 817.4 759.4 821.9 769.5 851.1C771.4 856.8 772.8 870.2 771.7 872.3L771.3 873.0L743.5 873.0C725.3 873.0 715.6 873.1 715.5 873.3C715.3 873.7 717.6 878.5 718.7 879.9C722.6 885.0 727.3 887.1 734.8 887.1C741.2 887.1 745.4 885.3 749.8 880.8L752.2 878.3L753.8 879.4C756.5 881.2 763.7 885.6 765.8 886.7C768.1 887.9 768.1 888.3 766.0 891.0C760.9 897.8 752.9 902.9 744.5 905.0C740.0 906.1 730.1 906.4 725.8 905.5ZM750.6 856.6C751.0 854.7 747.1 849.3 743.9 847.3C738.9 844.0 730.0 843.8 724.0 846.9C721.0 848.4 715.5 855.3 716.1 856.8C716.4 857.7 750.4 857.5 750.6 856.6Z", "M779.8 904.4C779.1 903.8 779.2 828.9 779.9 828.3C780.2 828.0 798.9 828.1 799.9 828.3C800.0 828.3 800.0 829.4 800.0 830.8C800.0 834.8 800.4 835.1 802.7 832.9C810.7 825.4 823.8 824.1 835.3 829.6C842.6 833.1 848.2 841.2 850.2 851.0C850.9 854.3 851.3 903.7 850.7 904.4C850.2 905.0 830.8 905.2 830.2 904.7C829.7 904.3 829.7 901.1 829.7 882.1C829.7 867.3 829.5 859.2 829.3 857.7C827.4 846.3 813.1 842.1 804.8 850.5C800.3 855.0 800.3 855.0 800.3 882.1C800.3 902.8 800.3 904.6 799.8 904.8C798.5 905.3 780.3 905.0 779.8 904.4Z", "M894.7 905.9C885.6 905.4 876.3 901.1 869.5 894.2C859.0 883.7 856.0 868.9 860.9 852.5C864.0 842.4 875.5 831.6 886.7 828.2C896.4 825.2 906.7 825.9 915.1 830.0C920.3 832.6 929.5 840.2 928.8 841.4C928.2 842.5 915.7 854.3 915.2 854.3C914.9 854.3 914.2 853.7 913.6 853.0C905.1 842.7 888.6 844.2 882.1 856.0C879.1 861.4 879.3 871.2 882.5 876.8C889.3 888.9 907.5 889.3 914.9 877.4C916.1 875.6 916.1 875.6 920.4 878.8C922.5 880.3 924.8 882.0 925.5 882.5C929.3 885.2 931.7 887.1 931.7 887.6C931.7 889.2 924.1 897.2 920.2 899.7C912.2 904.8 905.0 906.6 894.7 905.9Z", "M941.1 934.3C937.0 933.7 937.3 934.7 937.4 923.0L937.5 913.8L938.5 913.9C949.2 914.9 951.4 913.3 956.5 901.6C958.4 897.1 958.4 897.5 956.3 893.0C955.4 890.9 952.5 884.1 949.8 878.0C947.2 871.9 944.6 865.9 944.1 864.8C943.6 863.7 942.6 861.6 942.0 860.2C941.4 858.7 939.3 854.0 937.4 849.7C932.6 839.0 928.6 828.9 928.9 828.6C929.1 828.5 933.9 828.3 939.5 828.2C951.7 828.0 950.3 827.4 952.4 833.0C953.3 835.1 954.8 838.9 955.8 841.3C956.9 843.8 958.9 848.8 960.4 852.5C961.8 856.2 963.9 861.2 964.9 863.7C965.9 866.1 967.0 869.0 967.4 870.1C968.2 872.1 969.1 872.6 969.5 871.2C969.6 870.8 971.0 867.3 972.6 863.3C976.5 853.5 976.7 852.8 978.6 847.7C979.5 845.2 981.4 840.2 982.8 836.7C984.2 833.1 985.5 829.8 985.7 829.2C985.9 828.7 986.3 828.3 986.5 828.3C989.3 828.1 1007.9 828.4 1008.1 828.7C1008.3 828.8 1007.7 830.6 1006.7 832.9C1004.7 837.6 999.7 849.7 997.5 855.0C995.0 861.1 993.7 864.3 992.3 867.3C991.6 868.8 991.0 870.1 991.0 870.2C991.0 870.3 990.8 870.9 990.5 871.4C990.2 872.0 989.2 874.6 988.2 877.2C987.1 879.7 985.3 884.1 984.2 886.8C983.0 889.6 980.4 895.7 978.4 900.5C974.6 909.5 973.5 912.1 971.3 916.5C965.2 929.3 953.5 936.1 941.1 934.3Z"];
function onnSahne(o){
  const T='#0DBCC7',S='#040605',B='#FFFFFF',ctx=o.canvas.getContext('2d');
  const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(q,a,b)=>cl((q-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
  const io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,cik=t=>1-Math.pow(1-t,4);
  const SEMBOL=new Path2D(ONN_SEMBOL),HARF=ONN_HARF.map(d=>new Path2D(d));
  let W=0,H=0,D=1,R={x:0,y:0,w:0,h:0},mobil=false,t0=null,son='';

  function boyut(){
    const r=o.stage.getBoundingClientRect();W=Math.round(r.width||innerWidth);H=o.canvas.clientHeight||innerHeight;D=Math.min(3,Math.max(2,devicePixelRatio||1));
    o.canvas.width=Math.round(W*D);o.canvas.height=Math.round(H*D);mobil=W<760;
    const hd=document.querySelector('header'),ust=Math.round(hd?hd.offsetHeight:0);
    if(mobil){const ustler=[...o.stage.querySelectorAll('.sh-chap,.chap')].map(e=>e.offsetTop).filter(v=>v>0);R={x:0,y:ust,w:W,h:Math.max(110,Math.round(Math.min(H*.47,Math.min(H,...ustler)-22))-ust)}}
    else{const x=Math.round(W>1180?Math.max(W*.5,(W-1180)/2+644):W*.5);R={x,y:ust,w:W-x,h:H-ust}}
    son='';
  }
  const dolu=(c,x,y,w,h)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
  const daire=(c,x,y,r)=>{if(r<=0)return;ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
  const icinde=(yol,ciz)=>{ctx.save();ctx.beginPath();yol();ctx.clip();ciz();ctx.restore()};

  /* ---- sembol: O dairesi, çapraz ve dikey çubuk ayrı ayrı gelir (logo birimleriyle) ---- */
  const O=[468.5,545.4],RO=216.4,RI=113.5,U=[.7022,.712];
  const kur=(x,y,s)=>({x,y,s}),uygula=k=>{ctx.translate(k.x,k.y);ctx.scale(k.s,k.s);ctx.translate(-624,-545.4)};
  const ekran=(k,x,y)=>[k.x+(x-624)*k.s,k.y+(y-545.4)*k.s];
  function sembol(renk,k,a){                       /* a: {disk, delik, capraz, cubuk} 0..1 */
    ctx.save();uygula(k);ctx.fillStyle=renk;
    if(a.delik>=1&&a.capraz>=1&&a.cubuk>=1)ctx.fill(SEMBOL);
    else{
      const t=mix(-240,440,a.capraz),yari=(yon)=>{const c=[O[0]+U[0]*t,O[1]+U[1]*t],n=[-U[1]*3000,U[0]*3000],f=[U[0]*3000*yon,U[1]*3000*yon];
        ctx.moveTo(c[0]+n[0],c[1]+n[1]);ctx.lineTo(c[0]-n[0],c[1]-n[1]);ctx.lineTo(c[0]-n[0]+f[0],c[1]-n[1]+f[1]);ctx.lineTo(c[0]+n[0]+f[0],c[1]+n[1]+f[1]);ctx.closePath()};
      if(a.capraz>0)icinde(()=>ctx.rect(-3000,-3000,3876,9000),()=>icinde(()=>yari(-1),()=>ctx.fill(SEMBOL)));
      const halka=()=>{ctx.beginPath();ctx.arc(O[0],O[1],RO*a.disk,0,7);if(a.delik>0){ctx.moveTo(O[0]+RI*a.delik,O[1]);ctx.arc(O[0],O[1],RI*a.delik,0,7)}ctx.fill('evenodd')};
      if(a.disk>0&&a.capraz<1){if(a.capraz>0)icinde(()=>yari(1),halka);else halka()}
      if(a.cubuk>0){const dy=-(1-a.cubuk)*((k.y-R.y)/k.s+230);ctx.translate(0,dy);ctx.beginPath();ctx.moveTo(875,336.6);ctx.lineTo(912.4,336.6);ctx.bezierCurveTo(957.6,336.6,994.43,373.3,994.43,418.5);ctx.lineTo(994.43,755.31);ctx.lineTo(875,755.31);ctx.closePath();ctx.fill()}
    }
    ctx.restore();
  }

  /* ---- çizgi → kod: her satırın parçaları [başlangıç, bitiş, renk] ---- */
  const KOD=[[[0,.16,T],[.19,.44,B]],[[.08,.21,B],[.24,.31,T],[.34,.64,B]],[[.08,.30,B],[.33,.42,T]],[[.16,.36,T],[.39,.54,B],[.57,.90,B]],[[.16,.26,B],[.29,.62,B]],
    [[.16,.50,B],[.53,.62,T],[.65,.80,B]],[[.08,.14,B]],[[.08,.32,T],[.35,.52,B]],[[.16,.44,B],[.47,.76,T]],[[0,.10,B]]];
  /* ---- kod → sayfa: aynı parçalar sayfanın bloklarına oturur [x, y, en, boy, renk], renk yüzeyi oranıyla ---- */
  const SAYFA=[[.08,.07,.13,.02,T],[.60,.07,.09,.012,S],[.72,.07,.09,.012,S],[.84,.07,.09,.012,S],[.08,.18,.50,.075,S],[.08,.28,.38,.075,S],[.08,.38,.45,.075,S],
    [.08,.505,.30,.012,S],[.08,.535,.35,.012,S],[.08,.565,.22,.012,S],[.08,.62,.18,.06,T],[.28,.62,.14,.06,S],[.08,.76,.27,.32,S],[.365,.76,.27,.32,T],[.65,.76,.40,.32,S],
    [.115,.80,.09,.02,T],[.115,.85,.18,.012,B],[.40,.80,.09,.02,S],[.40,.85,.18,.012,S],[.685,.80,.09,.02,T],[.685,.85,.18,.012,B]];

  function ciz(q,zaman){
    if(t0===null)t0=zaman;let g=o.reduce||q>.045?1:cl((zaman-t0-150)/1700);if(o.reduce)q=0;
    const iz=q.toFixed(5)+g.toFixed(4);if(iz===son)return;son=iz;
    ctx.setTransform(D,0,0,D,0,0);ctx.clearRect(0,0,W,H);
    ctx.save();ctx.beginPath();ctx.rect(R.x,R.y,R.w,R.h);ctx.clip();
    const cx=R.x+R.w/2,cy=R.y+R.h/2,kisa=Math.min(R.w,R.h);
    const acilis=kur(cx,cy,Math.min(R.w*.72/741,R.h*.66/433));

    if(q<.27){                                     /* 1. turkuaz yüzey, siyah sembol; sonra iki daire */
      const en=R.w*io(seg(g,0,.42));dolu(T,R.x+R.w-en,R.y,en,R.h);
      const u=seg(q,.05,.115);
      if(u<=0)sembol(S,acilis,{disk:cik(seg(g,.3,.6)),delik:io(seg(g,.45,.68)),capraz:io(seg(g,.55,.86)),cubuk:cik(seg(g,.7,1))});
      else{
        const p0=ekran(acilis,O[0],O[1]),r0=RO*acilis.s,r1=Math.min(R.w*.285,R.h*.36),d=r1*.56,bul=io(seg(q,.095,.165)),buyu=io(seg(q,.19,.262));
        const uz=Math.hypot(R.w,R.h),ax=mix(p0[0],cx-d,bul),ay=mix(p0[1],cy,bul),ar=mix(mix(r0,r1,bul),uz*1.15,buyu);
        /* dikey çubuk açılıp ikinci daire olur, rengi aşağıdan yukarı beyaza döner */
        const b0=ekran(acilis,934.7,545.9),e=io(seg(q,.08,.155)),bw=mix(119.4*acilis.s,r1*2,e),bh=mix(418.7*acilis.s,r1*2,e),bx=mix(b0[0],cx+d,bul),by=mix(b0[1],cy,bul),hap=io(seg(q,.066,.1)),yr=Math.min(bw,bh)/2,br=[yr*hap,mix(82*acilis.s,yr,hap),yr*hap,yr*hap],bey=io(seg(q,.085,.15));
        if(u<1)sembol(S,acilis,{disk:1,delik:1-io(seg(q,.086,.115)),capraz:1-io(seg(q,.05,.09)),cubuk:hap>0?0:1});
        if(u>=1||bul>0)daire(S,ax,ay,ar);
        if(hap>0){
          const ikinci=()=>{ctx.beginPath();ctx.roundRect(bx-bw/2,by-bh/2,bw,bh,br)};
          ikinci();ctx.fillStyle=S;ctx.fill();
          ctx.save();ikinci();ctx.clip();dolu(B,bx-bw,by+bh/2-bh*bey,bw*2,bh*bey+1);
          if(bul>0){ctx.beginPath();ctx.arc(ax,ay,ar,0,7);ctx.clip();dolu(T,bx-bw,by+bh/2-bh*bey,bw*2,bh*bey+1)}ctx.restore()
        }
      }
    }
    if(q>=.225&&q<.80){                            /* 2-4. siyah yüzey: çizgiler, kod, sayfa */
      if(q>=.27)dolu(S,R.x,R.y,R.w,R.h);
      const M=KOD.length,don=io(seg(q,.365,.43)),aci=(1-don)*Math.PI/4,aralik=mix(Math.hypot(R.w,R.h)/M*.98,R.h*.72/M,don),kal=aralik*mix(.5,.42,don),L=Math.hypot(R.w,R.h)*1.3;
      const kw=R.w*.8,kx=-kw/2,beyaz=io(seg(q,.555,.63)),siyah=io(seg(q,.725,.785));
      const yb=R.y+R.h*(1-beyaz),ys=R.y+R.h*siyah;
      const parca=renkSec=>{
        let j=0;ctx.save();ctx.translate(cx,cy);ctx.rotate(aci);ctx.translate(-cx,-cy);
        const kutu=[];
        KOD.forEach((satir,i)=>{
          const y=cy+(i-(M-1)/2)*aralik,gir=io(seg(q,.225+i*.007,.30+i*.007)),k=io(seg(q,.395+i*.006,.465+i*.006)),sol=i%2===0;
          satir.forEach((s,n)=>{
            const a0=n?((satir[n-1][1]+s[0])/2*kw+kx):-L/2,a1=n<satir.length-1?((s[1]+satir[n+1][0])/2*kw+kx):L/2;
            let x0=mix(a0,kx+s[0]*kw,k),x1=mix(a1,kx+s[1]*kw,k);
            if(gir<1){if(sol)x1=Math.min(x1,mix(-L/2,L/2,gir));else x0=Math.max(x0,mix(L/2,-L/2,gir))}
            const h=SAYFA[j],m=io(seg(q,.56+Math.min(j,12)*.002,.625+Math.min(j,12)*.002));j++;if(x1<=x0)return;
            let X=cx+x0,Y=y-kal/2,w=x1-x0,b=kal;
            if(m>0){X=mix(X,R.x+h[0]*R.w,m);Y=mix(Y,R.y+h[1]*R.h,m);w=mix(w,h[2]*R.w,m);b=mix(b,h[3]*R.h,m)}
            if(don>=1&&(m===0||m===1)){X=Math.round(X);Y=Math.round(Y);w=Math.round(w);b=Math.max(2,Math.round(b))}
            kutu.push([renkSec(k>.5?s[2]:B,h[4],m),X,Y,w,b]);
          });
        });
        kutu.forEach(k=>dolu(...k));ctx.restore();
      };
      {
        /* turkuaz daire: çizgilerin üstünde, kodda imleç, sayfada görsel */
        const r1=Math.min(R.w*.285,R.h*.36),dd=io(seg(q,.255,.33)),im=io(seg(q,.375,.45)),sf=io(seg(q,.57,.65)),lo=io(seg(q,.735,.815));
        const imX=cx+kx+.155*kw,imY=cy+(M-1)/2*(R.h*.72/M),kp=kapanis(),pO=ekran(kp,O[0],O[1]);
        let X=mix(cx+r1*.56,R.x+R.w*.68,dd),Y=mix(cy,R.y+R.h*.34,dd),r=mix(r1,kisa*.2,dd);
        X=mix(X,imX,im);Y=mix(Y,imY,im);r=mix(r,R.h*.72/M*.21,im);
        X=mix(X,R.x+R.w*.86,sf);Y=mix(Y,R.y+R.h*.36,sf);r=mix(r,Math.min(R.w*.25,R.h*.27),sf);
        X=mix(X,pO[0],lo);Y=mix(Y,pO[1],lo);r=mix(r,RO*kp.s,lo);
        const katman=()=>{
          icinde(()=>ctx.rect(R.x,R.y,R.w,yb-R.y),()=>parca((c)=>c));
          if(beyaz>0)icinde(()=>ctx.rect(R.x,yb,R.w,R.y+R.h-yb),()=>{dolu(B,R.x,R.y,R.w,R.h);parca((c,h,m)=>m>.5?h:c===B?S:c)});
          if(siyah>0)dolu(S,R.x,R.y,R.w,ys-R.y);
        };
        if(q<.27){                                 /* siyah daire büyürken çizgiler yalnız siyahın içinde görünür */
          const buyu=io(seg(q,.19,.262)),ar=mix(r1,Math.hypot(R.w,R.h)*1.15,buyu);icinde(()=>ctx.arc(cx-r1*.56,cy,ar,0,7),()=>{parca(c=>c);daire(T,X,Y,r)});
        }else{katman();if(q<.80)daire(T,X,Y,r)}
      }
    }
    if(q>=.80){                                    /* 5. siyah yüzey, turkuaz sembol ve yazı */
      dolu(S,R.x,R.y,R.w,R.h);const k=kapanis(),lo=io(seg(q,.735,.815));
      if(lo<1){const sx=R.x+R.w*.86,sy=R.y+R.h*.36,sr=Math.min(R.w*.25,R.h*.27),p=ekran(k,O[0],O[1]);daire(T,mix(sx,p[0],lo),mix(sy,p[1],lo),mix(sr,RO*k.s,lo))}
      else sembol(T,k,{disk:1,delik:io(seg(q,.815,.85)),capraz:io(seg(q,.835,.895)),cubuk:cik(seg(q,.86,.915))});
      ctx.save();uygula(k);ctx.beginPath();ctx.rect(200,815,900,126);ctx.clip();
      HARF.forEach((h,i)=>{const e=cik(seg(q,.895+i*.006,.935+i*.006));if(e<=0)return;ctx.save();ctx.translate(0,(1-e)*130);ctx.fillStyle=i<3?B:T;ctx.fill(h,'evenodd');ctx.restore()});ctx.restore();
    }
    ctx.restore();
  }
  /* kapanıştaki logo: sembol + yazı birlikte ortalanır */
  const kapanis=()=>{const s=Math.min(R.w*.66/757,R.h*.66/608);return kur(R.x+R.w/2+(624-631)*s,R.y+R.h/2+(545.4-632.5)*s,s)};
  if(document.fonts)document.fonts.ready.then(()=>dispatchEvent(new Event('resize')));   /* yazı tipi gelince yeniden ölç */
  return{ciz,boyut};
}
