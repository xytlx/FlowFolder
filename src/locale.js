const lxKey='FlowFolder.language';
function firstLanguage() {
  try { return localStorage.getItem(lxKey)==='zh-CN'?'zh-CN':'en' } catch { return 'en' }
}
function rememberLanguage(code) {
  try { localStorage.setItem(lxKey,code) } catch { /* Storage is optional, including for local files. */ }
}
function updateSwitch(english) {
  document.documentElement.lang=english?'en':'zh-CN';
  document.getElementById('en').setAttribute('aria-pressed',String(english));
  document.getElementById('zh').setAttribute('aria-pressed',String(!english));
  document.querySelector('.lx-languages').setAttribute('aria-label',english?'Language':'语言');
}

// Bind only the initial page copy. User text, imported files and generated results are never traversed.
const lxPage={
  "FlowFolder · 自动化任务整理助手": "FlowFolder · Workflow organizer",
  "跳到主要内容": "Skip to content",
  "本机处理": "Local only",
  "使用帮助": "Help",
  "切换深浅色": "Switch theme",
  "返回刚才的整理进度": "Resume organizing",
  "把自动化任务": "Organize your ",
  "分门别类": "workflows",
  "打开项目，自动整理测试、打包、发布等任务。": "Group tests, builds and releases by purpose.",
  "先检查重名和引用，再导出整理好的副本。": "Check names and links before saving a separate copy.",
  "选择项目文件夹": "Choose a folder",
  "打开 ZIP 或文件": "Open ZIP or files",
  "也可直接拖入项目文件夹、ZIP 或": "Or drop a folder, ZIP or",
  "文件": "files here",
  "没有项目？用示例试试": "Practice with an example",
  "无需登录 GitHub": "No GitHub sign-in needed",
  "体验自动分组": "Group by purpose",
  "看看 12 个任务如何按用途归类": "Explore 12 workflows in a sample project",
  "练习解决重名": "Resolve duplicate names",
  "找出同名文件，避免相互覆盖": "Spot conflicting files before export",
  "第一次使用，应该选哪个文件？": "Which file should I open?",
  "如果你在 GitHub 下载了项目源码，直接打开下载的 ZIP。已经解压的项目，可以选包含": "Open a source ZIP from GitHub or select the project folder containing",
  "的文件夹，或直接多选这个目录里的工作流文件。浏览器可能把选择文件夹称为“上传”，这里的程序只在本机读取，不向网站发送文件。": ". You can also select several workflow files inside that folder. Your browser may say “Upload” when choosing a folder. FlowFolder reads files locally.",
  "普通文档、Windows 计划任务和手机自动化指令不适用。没有 GitHub 项目时，先试试上面的示例。": "This tool works with GitHub Actions workflows. Try one of the examples if you do not have a project.",
  "返回首页": "Home",
  "撤销": "Undo",
  "只下载文件名和分组，不含工作流内容": "Save names and groups only, without file contents",
  "保存清单": "Save list",
  "导出整理包": "Export ZIP",
  "逐项核对": "Review issues",
  "任务分组": "Groups",
  "全部任务": "All workflows",
  "新建分组": "New group",
  "搜索任务": "Search workflows",
  "搜索任务名称、文件名或触发条件": "Search names, files or triggers",
  "移动分组": "Move to group",
  "选择当前筛选下的全部任务": "Select all matching workflows",
  "任务名称": "Workflow",
  "触发条件": "Triggers",
  "所属分组": "Group",
  "检查": "Check",
  "没有匹配的任务。": "No matches. ",
  "查看全部任务": "Show all",
  "取消选择": "Clear selection",
  "上一页": "Previous page",
  "下一页": "Next page",
  "点击任务名查看详情，点击分组名称调整归类。检查仅覆盖常见配置和本地引用。": "Choose a workflow for details or a group to move it. Checks cover common settings and local references.",
  "不会修改原文件，也不会运行任务": "Originals stay intact. No workflows run here.",
  "关闭": "Close"
};
let lxEnglish=typeof document!=='undefined' && firstLanguage()==='en';
export function lx(english,chinese) { return lxEnglish?english:chinese }
export function lxInstall(onChange) {
  const setters=[];
  function bind(value,put) {
    const key=value.trim();
    if (!Object.hasOwn(lxPage,key)) return;
    const target=value.replace(key,()=>lxPage[key]);
    setters.push(()=>put(lx(target,value)));
  }
  const tree=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT);
  let node;
  while ((node=tree.nextNode())) {
    const ref=node;
    if (!ref.parentElement.closest('svg,script,style,code,pre,textarea,[contenteditable],.lx-languages'))
      bind(ref.data,v=>ref.data=v);
  }
  for (const el of document.querySelectorAll('[title],[aria-label],[placeholder],[alt],[label],[aria-description],[data-tip],[data-title]')) {
    for(const key of ['title','aria-label','placeholder','alt','label','aria-description','data-tip','data-title']) {
      if (el.hasAttribute(key)) bind(el.getAttribute(key),v=>el.setAttribute(key,v));
    }
  }
  function apply() {
    updateSwitch(lxEnglish);
    for(const set of setters) set();
  }
  apply();
  for (const id of ['en','zh']) {
    document.getElementById(id).addEventListener('click',()=>{
      if (lxEnglish===(id==='en')) return;
      lxEnglish=id==='en';
      rememberLanguage(lx('en','zh-CN'));
      apply();
      onChange();
    });
  }
}

export function inputError(reason) {
  const error=new Error(reason);
  error.flowFolderInput=true;
  return error;
}
