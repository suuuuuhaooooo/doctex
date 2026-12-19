// doctex TeX core (BusyTeX data package): writes the preloaded core files into the virtual file system
(function(){
  var IDX=[["/bin/busytex",0,1],["/etc/passwd",1,52],["/etc/fonts/fonts.conf",53,313],["/texlive/fonts.conf",366,313],["/texlive/texmf.cnf",679,615],["/texlive/texmf-dist/web2c/texmf.cnf",1294,43630],["/texlive/texmf-dist/texmf-var/web2c/xetex/xelatex.fmt",44924,5949362],["/texlive/icudt78l.dat",5994286,5462944],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSans-Bold.ttf",11457230,708920],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSans-BoldOblique.ttf",12166150,645600],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSans-Oblique.ttf",12811750,637648],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSans.ttf",13449398,759720],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSansMono-Bold.ttf",14209118,334268],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSansMono.ttf",14543386,343140],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSerif-Bold.ttf",14886526,356668],["/texlive/texmf-dist/fonts/truetype/public/dejavu/DejaVuSerif.ttf",15243194,380660],["/texlive/texmf-dist/ls-R",15623854,474]];
  var B=self.BusytexPipeline;if(!B.preRun)B.preRun=[];
  B.preRun.push(function(Module){
    var buf=self.DT_CORE,FS=Module.FS;
    IDX.forEach(function(e){var p=e[0],d=p.slice(0,p.lastIndexOf('/'))||'/';try{FS.mkdirTree(d)}catch(x){}try{FS.writeFile(p,buf.subarray(e[1],e[1]+e[2]))}catch(x){}});
  });
})();
