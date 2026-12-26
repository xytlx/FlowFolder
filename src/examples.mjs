import {lx} from './locale.js';
// Synthetic workflows. Never imported automatically, never executed by FlowFolder.
export function examples(clash=false){
 const lines=[
 ['test.yml',lx("Automated tests","自动化测试"),'[push, pull_request]'],
 ['lint.yml',lx("Check formatting","代码格式检查"),'pull_request'],
 ['build-desktop.yml',lx("Build desktop app","打包桌面程序"),'workflow_dispatch'],
 ['docker-build.yml',lx("Build image","构建镜像"),'workflow_call'],
 ['release.yml',lx("Publish release","发布正式版本"),'workflow_dispatch','docker-build.yml'],
 ['deploy-preview.yml',lx("Deploy preview","部署预览版"),'pull_request'],
 ['docs.yml',lx("Update help","更新帮助文档"),'push'],
 ['codeql.yml',lx("Security","安全扫描"),'pull_request'],
 ['dependency-audit.yml',lx("Audit dependencies","依赖检查"),'workflow_dispatch'],
 ['issue-triage.yml',lx("Triage feedback","整理用户反馈"),'issues'],
 ['cleanup.yml',lx("Clean caches","清理旧缓存"),'workflow_dispatch'],
 ['translate.yml',lx("Sync translations","同步翻译"),'workflow_dispatch']
 ];
 if(clash){
   lines.length=4;
   lines[0][0]='web/test.yml';
   lines.push(['mobile/test.yml',lx("Mobile tests","移动端测试"),'push']);
 }
 return lines.map(([path,title,on,call])=>{
  const yaml=lx("# FlowFolder local example. Keep out of real projects.\nname: ","# FlowFolder 本地演示，请勿直接发布\nname: ")+title+'\non: '+on+'\njobs:\n  demo:\n'+
    (call?'    uses: ./.github/workflows/'+call+'\n':'    runs-on: ubuntu-latest\n    steps:\n      - run: echo "FlowFolder demo"\n');
  return {path,data:new TextEncoder().encode(yaml)};
 });
}
