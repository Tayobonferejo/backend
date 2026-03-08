

//const names = require("./global")
//const test = require("./utility")
//require("./grade.js")

//	names.sayHi('susan')
//        names.sayHi(names.john)
//        names.sayHi(names.peter)

//console.log(names)
//console.log(test)

const path = require("path")

console.log(path.sep)

const filePath = path.join("/content/", "subfolder", "test.txt")
console.log(filePath)

const base = path.basename(filePath)
console.log(base);

const absolute = path.resolve(__dirname, "content", "subfolder", "test.txt")

console.log(absolute)
