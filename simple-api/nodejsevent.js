const EventEmitter = require('node:events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
myEmitter.on('waterfall', () => {
  console.log('pelase turned on the motor');
  setTimeout(() => {
    console.log('motor is on! it s gentle reminder to turn off after 2 sec');
  }, 2000);
});

console.log("the script is running")
myEmitter.emit('waterfall');

console.log("the script is still running")
myEmitter.emit('waterfall');
// myEmitter.emit('event');