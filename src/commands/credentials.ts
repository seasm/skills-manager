import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { SecurityManager } from '../core/security';
import inquirer from 'inquirer';

const security = new SecurityManager();

export function createCredentialCommands(program: Command): void {
  const credCmd = program
    .command('credential')
    .description('管理密码和凭据');

  credCmd
    .command('add <name>')
    .description('添加凭据')
    .option('-t, --type <type>', '凭据类型', 'password')
    .action(async (name, options) => {
      const { value } = await inquirer.prompt([{
        type: 'password',
        name: 'value',
        message: '请输入凭据值:',
        mask: '*'
      }]);

      if (await security.addCredential(name, value, options.type)) {
        console.log(chalk.green(`✓ 已添加凭据: ${name}`));
      } else {
        console.log(chalk.red('✗ 添加失败'));
      }
    });

  credCmd
    .command('list')
    .description('列出所有凭据')
    .action(async () => {
      const creds = await security.listCredentials();
      
      if (creds.length === 0) {
        console.log(chalk.yellow('没有存储的凭据'));
        return;
      }

      const table = new Table({
        head: [chalk.cyan('名称'), chalk.cyan('类型'), chalk.cyan('创建时间'), chalk.cyan('最后使用')],
        colWidths: [20, 12, 25, 25]
      });

      for (const cred of creds) {
        table.push([
          cred.name,
          cred.type,
          cred.createdAt.slice(0, 19),
          cred.lastUsed ? cred.lastUsed.slice(0, 19) : '从未'
        ]);
      }

      console.log(table.toString());
    });

  credCmd
    .command('delete <name>')
    .description('删除凭据')
    .action(async (name) => {
      if (await security.deleteCredential(name)) {
        console.log(chalk.green(`✓ 已删除凭据: ${name}`));
      } else {
        console.log(chalk.red('✗ 删除失败'));
      }
    });

  credCmd
    .command('inject <name>')
    .description('将凭据注入环境变量')
    .requiredOption('-e, --env <env>', '环境变量名')
    .action(async (name, options) => {
      if (await security.injectEnv(name, options.env)) {
        console.log(chalk.green(`✓ 已将 ${name} 注入环境变量 ${options.env}`));
      } else {
        console.log(chalk.red('✗ 注入失败'));
      }
    });
}
