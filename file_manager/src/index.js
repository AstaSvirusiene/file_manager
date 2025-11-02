import os from 'node:os';
import readline from 'node:readline'
import { stdin as input, stdout as output } from 'node:process';

function greeting() {
const firstParam = process.argv.slice(2).join('');
const index = firstParam.indexOf('=') + 1
const length = firstParam.length
const username = firstParam.substring(index, length) || 'Anonymous'

const rl = readline.createInterface({ input, output });
const currentDirectory = os.homedir()
const prompt = `You are currently in ${currentDirectory}`
console.log(`Welcome to the File Manager, ${username}!`)
console.log(prompt)

rl.on('line', (input) => {
    const command = input.trim()
    if (command === '.exit') {
        rl.pause()
    }
    
 })
rl.on('SIGINT', () => {
   rl.pause()
})
}
greeting()