// Synthetic workflows. Never imported automatically, never executed by FlowFolder.
export function examples(clash=false){
 const lines=[
 ['test.yml','自动化测试','[push, pull_request]'],
 ['lint.yml','代码格式检查','pull_request'],
 ['build-desktop.yml','打包桌面程序','workflow_dispatch'],
 ['docker-build.yml','构建镜像','workflow_call'],
 ['release.yml','发布正式版本','workflow_dispatch','docker-build.yml'],
 ['deploy-preview.yml','部署预览版','pull_request'],
 ['docs.yml','更新帮助文档','push'],
 ['codeql.yml','安全扫描','pull_request'],
 ['dependency-audit.yml','依赖检查','workflow_dispatch'],
 ['issue-triage.yml','整理用户反馈','issues'],
 ['cleanup.yml','清理旧缓存','workflow_dispatch'],
 ['translate.yml','同步翻译','workflow_dispatch']
 ];
 if(clash){
   lines.length=4;
   lines[0][0]='web/test.yml';
   lines.push(['mobile/test.yml','移动端测试','push']);
 }
 return lines.map(([path,title,on,call])=>{
  const yaml='# FlowFolder 本地演示，请勿直接发布\nname: '+title+'\non: '+on+'\njobs:\n  demo:\n'+
    (call?'    uses: ./.github/workflows/'+call+'\n':'    runs-on: ubuntu-latest\n    steps:\n      - run: echo "FlowFolder demo"\n');
  return {path,data:new TextEncoder().encode(yaml)};
 });
}
