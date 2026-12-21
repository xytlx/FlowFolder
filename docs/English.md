# FlowFolder 0.1.1

A local organizer for GitHub Actions workflows. The interface is in Simplified Chinese. Download **FlowFolder.html** and open it in Edge or Chrome. No account, server or installation is required.

1. Try **体验自动分组** to group 12 sample workflows. **练习解决重名** lets you resolve a filename collision.
2. Use **选择项目文件夹** for a project containing `.github/workflows`, or **打开 ZIP 或文件** for a repository ZIP or loose YAML files.
3. Click a group to change it. Select multiple rows to move them together. **撤销** undoes a change. Open flagged tasks to review problems before export.
4. **保存清单** downloads a Markdown index only. **导出整理包 → 下载 ZIP** saves a complete workflow bundle. Export before refreshing, closing the tab or switching projects.

The bundle is a subset of the repository. It contains flat copies under `project/.github/workflows`, grouped copies under `project/FlowFolder/groups`, and a SHA-256 baseline in `project/FlowFolder/map.json`. Keep these together. Reopen the ZIP or the extracted project directory, choose between divergent copies and export again. Extract **恢复原件.zip** into an empty folder to recover inputs from that session. Loose files are numbered to preserve duplicates.

Source files are never modified or executed. Review changes before committing and keep backups private. Static checks cover common structural errors and local references. They cannot predict a successful run on GitHub. Up to 300 workflows per project, 512 KiB per file, 12 MiB selected in total and 128 MiB per input ZIP.

Node.js 22+ is needed only for development. Run `node scripts/build.mjs --check` and `node --test`. See the [Chinese guide](../README.md) and [license](../LICENSE).
