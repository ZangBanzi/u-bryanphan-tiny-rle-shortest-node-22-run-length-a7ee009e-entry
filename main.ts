f=require('fs'),({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env);n=f.readdirSync(i)[0]
try{f.mkdirSync(o)}catch{}f.writeFileSync(o+'/'+n.replace(/in$/,'out'),f.readFileSync(i+'/'+n,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
