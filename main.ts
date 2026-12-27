f=require('fs');try{n=f.readdirSync('/input').find(x=>x.endsWith('.in'))}catch{n=0}
o=(f.readFileSync(n?'/input/'+n:0)+'').replace(/\r\n/g,'\n').replace(/([^\n])([^\n])/gu,'$2$1').replace(/\n?$/,'\n')
if(n){try{f.mkdirSync('/output')}catch{}f.writeFileSync('/output/'+n.slice(0,-2)+'out',o)}
process.stdout.write(o)
