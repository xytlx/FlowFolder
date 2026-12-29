# FlowFolder

**0.2.1**  In the offline page, press **Alt + /** to find a button or field. Enter moves focus without activating it. Esc returns to your work. Keyboard focus is easier to see and the page respects reduced motion.


Review, group and export GitHub Actions workflow files without running them.

[**Download FlowFolder.html**](https://github.com/xytlx/FlowFolder/releases/latest/download/FlowFolder.html) · [All downloads](https://github.com/xytlx/FlowFolder/releases/latest) · [Chinese guide](README.zh-CN.md)

![The FlowFolder workspace using demonstration data](docs/preview.png)

## Getting started

Save **FlowFolder.html** and open it in a recent desktop version of Edge or Chrome. The source ZIP is for developers. The interface starts in English. Switch to Simplified Chinese in the app. If local preference storage is unavailable, the switch works for the current session.

1. Choose **Group by purpose** for a practice project. For your own work, open a source ZIP, a project folder containing `.github/workflows`, or individual YAML workflow files. This is a GitHub Actions organizer.
2. Review suggested groups. Click a workflow name to inspect it. Choose a group to move a workflow or select multiple rows. **Undo** reverses the last change. Switching languages preserves file contents and existing folder names.
3. Resolve flagged problems, then select **Export ZIP**. The ZIP contains a grouped copy, the flat layout used by GitHub, the manifest, and a backup. Reopen the downloaded ZIP to review later changes.

Workflows may include private information. Check the entire ZIP before sharing. Compare changes on a separate branch before using any output in a real repository. The local checks are limited to common configuration and reference issues. No workflow is executed, uploaded or committed by the app.

## Browser extension

Download [FlowFolder-Extension.zip](https://github.com/xytlx/FlowFolder/releases/latest/download/FlowFolder-Extension.zip) and extract it. In the browser extension settings, enable developer mode, choose **Load unpacked**, and select the folder containing `manifest.json`. Remove the extension from the same settings page. Managed browsers may restrict this option.

## Verification and support

The latest release provides the downloadable files and SHA256SUMS.txt. Keep the old version and export important data before upgrading. Check the new copy before retiring the previous one. For bug reports, include a small synthetic example and the app version. Never post private files or credentials.

[Build and test](docs/verification.md) · [Release notes](CHANGELOG.md) · [Rights and credits](RIGHTS.md) · [MIT license](LICENSE)
