> 以下为 0.1.0 版的历史记录，保留当时的项目名、文件名与测试范围。新版请参阅[使用说明](../README.md)和[权利说明](../RIGHTS.md)。

# FlowFolder 0.1.0 测试说明

本版在 Windows、Node.js 24 和桌面浏览器临时配置中验证。测试只使用样本和项目副本。以下命令均从源码根目录运行。

## 无需下载依赖的检查

```sh
node scripts/build.mjs --check
node --test
node scripts/check-project.mjs .
```

- 第一条逐一核对单文件和扩展的生成内容。修改源码后先用 `node scripts/build.mjs` 更新成品。
- 第二条执行 48 项自动化测试。覆盖分组、文件名、重名、无效 YAML、工作流调用、缺失和循环关系、版本变更、还原、只读项目检查、ZIP 边界以及 300 个任务的往返。
- 第三条检查项目本身的工作流。若改为一个解压后的 `project` 路径，还会对照分组清单。

## 可选的浏览器回归检查

本次使用 Playwright 1.62.1、axe-core 4.10.3 和已安装的 Edge、Chrome。开发者复测时可以单独准备相应依赖。用户打开成品不需要安装这些工具。以下为 PowerShell 示例。

```powershell
npm install --no-save --package-lock=false playwright@1.62.1 axe-core@4.10.3
node scripts/browser.cjs
$env:BROWSER='chrome'
node scripts/browser.cjs
Remove-Item Env:BROWSER
node scripts/extension-check.cjs
node scripts/access.cjs
```

- 单文件检查使用离线浏览器环境，观察异常和外部请求。测试键盘、拖入文件、目录选择、ZIP 导入、导出、重复导入、搜索、分组、批量操作、分页、撤销、重名、不同版本取舍、错误提示和清单。用自动化接口向文件选择框填入测试文件。
- 界面检查包含 320、375、768、812、1024、1440 像素宽度、深浅色和小屏放大文字。截图及下载的 ZIP 留在 `.qa/` 中，不参与打包。
- 扩展检查使用 Edge 临时配置加载解压目录，核对工具栏事件监听、页面打开、分组、撤销和下载。未使用个人浏览器配置，也未在应用商店发布。
- 无障碍扫描覆盖首页、帮助、工作区、详情、移动分组、导出、深色、冲突与窄屏 9 个状态。自动化扫描不能代替读屏用户测试。
- 浏览器检查和无障碍脚本可接收一个 HTML 路径，扩展脚本可接收解压目录。无障碍脚本可额外传入本地 axe.min.js 路径。

## 发布时的附加检查

- 使用 NameFerry、PickRelease、PastePure 三个本地项目的实际工作流，核对 GitHub 版、分组版和恢复版与原件的字节。
- 将调研收集的 61 个真实文件名配上模拟内容，按项目分开往返，再合并导入。确认 3 组重名涉及的 6 个文件都会被标记，且冲突未解决时不能导出。这项测试仅验证文件名处理。
- 在干净的目录中解压两个发行 ZIP，验证文件清单、版本、内容及 SHA-256 校验值，再复跑检查。独立解压浏览器下载的 ZIP，验证编号备份、两份副本和嵌套的恢复包。
- 未向 GitHub 提交测试文件，未实际运行工作流。窄屏视口测试不等于手机真机验证。
