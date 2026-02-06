#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { createSkillCommands } from './commands/skills';
import { createCredentialCommands } from './commands/credentials';
import { createKeyCommands } from './commands/keys';

const program = new Command();

program
  .name('skm')
  .description('Skills Manager - OpenClaw Skills 管理工具')
  .version('0.1.0');

// 添加各个命令模块
createSkillCommands(program);
createCredentialCommands(program);
createKeyCommands(program);

// 默认显示帮助
if (process.argv.length === 2) {
  program.help();
}

program.parse();
