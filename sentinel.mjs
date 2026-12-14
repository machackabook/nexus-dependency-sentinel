#!/usr/bin/env node
/**
 * NEXUS DEPENDENCY SENTINEL v0.1.0
 * Offline package.json dependency audit; no install or network side effects.
 * Run from a project: node sentinel.mjs [path/to/package.json] [--strict]
 */
import { readFile } from "node:fs/promises";
const FLOATING = /^(\*|latest|x|\^|~|>=|>|\s*$)/i;
export function auditManifest(manifest) {
  const groups=["dependencies","devDependencies","optionalDependencies","peerDependencies"];
  const findings=[];
  for(const group of groups) for(const [name,range] of Object.entries(manifest[group]??{})) {
    const value=String(range);
    findings.push({name,group,range:value,status:FLOATING.test(value)?"FLOATING":"DECLARED"});
  }
  return {name:manifest.name??"unnamed",count:findings.length,floating:findings.filter(x=>x.status==="FLOATING"),findings};
}
if(process.argv.includes("--self-test")){
  const r=auditManifest({name:"fixture",dependencies:{safe:"1.2.3",loose:"^2.0.0",wild:"*"}});
  if(r.floating.length!==2) throw new Error("sentinel self-test failed");
  console.log("SENTINEL_SELF_TEST=PASS",JSON.stringify({count:r.count,floating:r.floating.length}));
} else {
  const path=process.argv.find(x=>x.endsWith(".json"))??"package.json";
  try {
    const manifest=JSON.parse(await readFile(path,"utf8")); const report=auditManifest(manifest);
    console.log(JSON.stringify(report,null,2));
    if(process.argv.includes("--strict") && report.floating.length) process.exitCode=1;
  } catch(error) { console.error(`SENTINEL_ERROR: ${error.message}`); process.exitCode=2; }
}