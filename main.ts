F=require('fs'),i=F.readdirSync('/input')[0],s=''+F.readFileSync('/input/'+i)
F.writeFileSync(`/output/${i.slice(0,-3)}.out`,s.replace(/^.*\n|([A-Z])\1*/g,(m,c)=>c?m.length+c:''))
