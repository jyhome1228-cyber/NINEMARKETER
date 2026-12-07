import {build} from 'esbuild';
import {chromium} from 'playwright';
const bundle=await build({entryPoints:['tests/svg-browser-entry.ts'],bundle:true,platform:'browser',format:'iife',globalName:'SvgQA',write:false});
const browser=await chromium.launch({headless:true});
try{const page=await browser.newPage();await page.route('https://svg-qa.test/',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html><head></head><body></body></html>'}));await page.goto('https://svg-qa.test/');await page.addScriptTag({content:bundle.outputFiles[0].text});const result=await page.evaluate(()=>globalThis.SvgQA.verifySvg());console.log('SVG browser QA passed:',result.checks);}finally{await browser.close();}
