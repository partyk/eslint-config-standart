const fs = require('fs');
const Thing = require('thing');

fs.exists(__dirname + '/file', function(err) {
    process.exit(err);
});

export function load(callback, err) {
    callback('failed');
    return new require('other')(Thing, err);
}

export function handle(error) {
    return process.env;
}

exports = {};
export const buf = new Buffer(1);
export const p = new Promise((yes, no) => yes(no));
export const path = __filename + '/x';
