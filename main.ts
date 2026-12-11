F=require('fs'),[i]=F.readdirSync('/input'),s=F.readFileSync('/input/'+i)+''
F.writeFileSync(`/output/${i.slice(0,-3)}.out`,s.replace(/([A-Z])\1*|\d+\n/g,(m,c)=>c?m.length+c:''))
