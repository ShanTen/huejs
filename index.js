#!/usr/bin/env node

const os = require('os');
const readline = require('readline');

// Windows support for ANSI colors (optional, modern Windows supports this natively)
if (os.platform() === 'win32') {
  // Enable Virtual Terminal Processing on Windows
  const { spawnSync } = require('child_process');
  spawnSync('cmd.exe', ['/c', ''], { stdio: 'inherit' });
}

let printMode = false;

const commands = {};

const COMMANDS = {
  // Labels
  info: [33, '[!] '],
  que: [34, '[?] '],
  bad: [31, '[-] '],
  good: [32, '[+] '],
  run: [97, '[~] '],

  // Colors
  green: 32,
  lgreen: 92,
  lightgreen: 92,
  grey: 37,
  black: 30,
  red: 31,
  lred: 91,
  lightred: 91,
  cyan: 36,
  lcyan: 96,
  lightcyan: 96,
  blue: 34,
  lblue: 94,
  lightblue: 94,
  purple: 35,
  yellow: 93,
  white: 97,
  lpurple: 95,
  lightpurple: 95,
  orange: 33,

  // Styles
  bg: ';7',
  bold: ';1',
  italic: '3',
  under: '4',
  strike: '09',
};

function _gen(string, prefix, key) {
  const colored = prefix ? prefix : string;
  const notColored = prefix ? string : '';
  const code = typeof key === 'number' ? `${key}` : key;
  const result = `\x1b[${code}m${colored}\x1b[0m${notColored}`;
  if (printMode) {
    console.log(result);
  } else {
    return result;
  }
}

// Dynamically create functions for each command
for (const key in COMMANDS) {
  const val = COMMANDS[key];
  const value = Array.isArray(val) ? val[0] : val;
  const prefix = Array.isArray(val) ? val[1] : '';
  commands[key] = (s) => _gen(s, prefix, value);
}

module.exports = commands;