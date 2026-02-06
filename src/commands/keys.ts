import { Command } from 'commander';
import chalk from 'chalk';
import { SecurityManager } from '../core/security';
import inquirer from 'inquirer';

const security = new SecurityManager();

export function createKeyCommands(program: Command): void {
  const keyCmd = program
    .command('key')
    .description('管理 API Keys');

  keyCmd
    .command('add <provider>')
    .description('添加 API Key')
    .requiredOption('-n, --name <name>', 'Key 名称')
    .option('-s, --skills <skills>', '允许的 skills（逗号分隔）', '*')
    .option('-r, --rate-limit <limit>', '频率限制', '100/hour')
    .action(async (provider, options) => {
      const { value } = await inquirer.prompt([{
        type: 'password',
        name: 'value',
        message: '请输入 API Key:',
        mask: '*'
      }]);

      const allowedSkills = options.skills.split(',').map((s: string) => s.trim());
      
      if (await security.addApiKey(provider, options.name, value, allowedSkills, options.rateLimit)) {
        console.log(chalk.green(`✓ 已添加 API Key: ${provider}/${options.name}`));
      } else {
        console.log(chalk.red('✗ 添加失败'));
      }
    });

  keyCmd
    .command('list')
    .description('列出所有 API Keys')
    .action(async () => {
      const keys = await security.listApiKeys();
      
      if (Object.keys(keys).length === 0) {
        console.log(chalk.yellow('没有存储的 API Keys'));
        return;
      }

      console.log(chalk.cyan('API Keys'));
      console.log('─────────────────────────');
      
      for (const [provider, keyList] of Object.entries(keys)) {
        console.log(chalk.blue(`├── ${provider}`));
        for (const [name, info] of Object.entries(keyList as Record<string, any>)) {
          const usage = info.usageCount || 0;
          console.log(`│   ├── ${name} ${chalk.gray(`(使用: ${usage}次)`)}`);
        }
      }
    });

  keyCmd
    .command('delete <provider>')
    .description('删除 API Key')
    .requiredOption('-n, --name <name>', 'Key 名称')
    .action(async (provider, options) => {
      if (await security.deleteApiKey(provider, options.name)) {
        console.log(chalk.green(`✓ 已删除 API Key: ${provider}/${options.name}`));
      } else {
        console.log(chalk.red('✗ 删除失败'));
      }
    });
}
