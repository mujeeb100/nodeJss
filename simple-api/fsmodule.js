const fs    = require("fs");
fs.readFileSync("file.txt","utf-8",(error,data) => {
    console.log(error,data)
});

const a = fs.readFileSync("file.txt","utf-8");
console.log(a);


console.log("fininsh reading file");
