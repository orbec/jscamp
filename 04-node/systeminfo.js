import os from 'node:os'
import ms from 'ms'

console.log(os.type())
console.log(os.platform())
console.log(os.arch())
console.log((os.totalmem() / 1024 / 1024 / 1024).toFixed(2))
console.log((os.freemem() / 1024 / 1024 / 1024).toFixed(2))
console.log(os.homedir())
console.log(ms(os.uptime() * 1000, { long: true }))
