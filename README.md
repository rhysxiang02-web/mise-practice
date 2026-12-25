# Refund rate with mise and Node.js

Two of four fictional paid orders had a refund. **The refund rate is 50%.**
A second refund on order A does not change the number of affected orders.

| Order | Refunded |
| --- | --- |
| A | Yes |
| B | Yes |
| C | No |
| D | No |

## Run locally

With mise installed, review [mise.toml](mise.toml) first. It pins Node.js 26.15.1 and defines two tasks. No npm packages are needed.

```sh
git clone https://github.com/rhysxiang02-web/mise-practice.git
cd mise-practice
mise trust
mise install
mise run report
mise run test
```

Expected output from the report

```text
2 / 4 paid orders refunded (50.0%)
```

[orders.csv](orders.csv) uses two unquoted columns. Each ID represents a paid order. Any yes flag counts, including partial refunds. The denominator is distinct paid orders. A header-only file returns N/A. This measures affected orders, not the share of revenue refunded.

## Practice notes

The original exercise covered mise setup in a Codespace and file navigation in VS Code. The project configuration, report and tests are an AI-assisted extension of the [original metric definition](https://github.com/rhysxiang02-web/github-practice-).

在 VS Code 按 Cmd + P 查找 README.md、orders.csv 和 report.mjs。在项目根目录运行 `git status`，给 orders.csv 末尾再加一行 `A,yes`，用 `git diff orders.csv` 查看变化。再次运行 `mise run report`，结果仍是 50%。练习后撤销新增行。

mise 的 shell 激活命令让新终端随目录切换工具版本。这里也可以用 `mise run` 直接按项目配置运行任务。
