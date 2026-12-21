import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
test('toolbar package requests no site or file permissions and has real icons',()=>{
 const path=s=>new URL('../extension/'+s,import.meta.url);
 assert.ok(fs.existsSync(path('manifest.json')),'manifest missing');
 const m=JSON.parse(fs.readFileSync(path('manifest.json')));
 assert.equal(m.manifest_version,3);
 assert.equal(m.version,JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url))).version);
 assert.ok(fs.existsSync(path(m.background.service_worker)));
 for(const k of ['permissions','host_permissions','content_scripts'])assert.equal(m[k]?.length||0,0);
 for(const [size,name] of Object.entries(m.icons)){
  const bytes=fs.readFileSync(path(name));
  assert.equal(bytes.readUInt32BE(16),+size);assert.equal(bytes.readUInt32BE(20),+size);
 }
});
