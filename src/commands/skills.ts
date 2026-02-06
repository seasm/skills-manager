import { Command } from 'commander';
import chalk from 'chalk';
import Table from 'cli-table3';
import { SkillRegistry } from '../core/registry';
import { SecurityManager } from '../core/security';
import inquirer from 'inquirer';

const registry = new SkillRegistry();
const security = new SecurityManager();

export function createSkillCommands(program: Command): void {
  const skillCmd = program
    .command('list')
    .description('列出所有已安装的 skills')
    .option('-s, --status <status>', '按状态筛选 (ready/missing/disabled)')
    .option('-c, --category <category>', '按分类筛选')
    .action((options) => {
      const skills = registry.listAll(options.status, options.category);
      
      if (skills.length === 0) {
        console.log(chalk.yellow('没有找到 skills'));
        return;
      }

      const table = new Table({
        head: [chalk.cyan('名称'), chalk.cyan('描述'), chalk.cyan('分类'), chalk.cyan('状态')],
        colWidths: [20, 45, 10, 8]
      });

      for (const skill of skills) {
        const statusStr = skill.status === 'ready' ? chalk.green('●') :
                         skill.status === 'disabled' ? chalk.gray('○') : chalk.red('✗');
        
        table.push([
          chalk.green(skill.name),
          skill.description.slice(0, 42) + (skill.description.length > 42 ? '...' : ''),
          chalk.blue(skill.category),
          statusStr
        ]);
      }

      console.log(table.toString());
      console.log(`\n总计: ${skills.length} 个 skills`);
    });

  program
    .command('stats')
    .description('显示 skills 统计信息')
    .action(() => {
      const stats = registry.getStats();
      console.log(chalk.cyan('Skills 统计'));
      console.log('─────────────────────────');
      console.log(`总计: ${stats.total}`);
      console.log(chalk.green(`就绪: ${stats.ready}`));
      console.log(chalk.red(`缺失: ${stats.missing}`));
      console.log(chalk.gray(`禁用: ${stats.disabled}`));
      console.log(`分类: ${stats.categories}`);
    });

  program
    .command('search <query>')
    .description('搜索 skills')
    .action((query) => {
      const results = registry.search(query);
      
      if (results.length === 0) {
        console.log(chalk.yellow(`未找到匹配 '${query}' 的 skill`));
        return;
      }

      console.log(chalk.bold(`\n找到 ${results.length} 个结果:\n`));
      
      for (const skill of results) {
        console.log(chalk.green(`• ${skill.name}`));
        console.log(chalk.gray(`  ${skill.description}`));
        console.log(`  分类: ${skill.category} | 状态: ${skill.status}\n`);
      }
    });

  program
    .command('info <name>')
    .description('查看 skill 详情')
    .action((name) => {
      const skill = registry.get(name);
      
      if (!skill) {
        console.log(chalk.red(`未找到 skill: ${name}`));
        return;
      }

      console.log(chalk.cyan(skill.name));
      console.log('─────────────────────────');
      console.log(`描述: ${skill.description}`);
      console.log(`版本: ${skill.version}`);
      console.log(`分类: ${skill.category}`);
      console.log(`状态: ${skill.status}`);
      console.log(`路径: ${skill.path}`);
    });

  program
    .command('enable <name>')
    .description('启用 skill')
    .action((name) => {
      if (registry.enable(name)) {
        console.log(chalk.green(`✓ 已启用 skill: ${name}`));
      } else {
        console.log(chalk.red(`✗ 无法启用 skill: ${name}`));
      }
    });

  program
    .command('disable <name>')
    .description('禁用 skill')
    .action((name) => {
      if (registry.disable(name)) {
        console.log(chalk.yellow(`✓ 已禁用 skill: ${name}`));
      } else {
        console.log(chalk.red(`✗ 无法禁用 skill: ${name}`));
      }
    });
}
