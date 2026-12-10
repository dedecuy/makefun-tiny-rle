f=require('fs')
;[i]=f.readdirSync('/input')
s=f.readFileSync('/input/'+i)+''
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(s.search('\n')+1).replace(/(.)\1*/g,m=>m.length+m[0]))
