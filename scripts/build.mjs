import {readFileSync} from "node:fs";
import {build} from "esbuild";
const license=readFileSync("docs/third-party/dxcc-LICENSE.txt","utf8");
const notice="DXCC data adapted from k0swe/dxcc-json (d9b36ad02e212ae2d2207422ffc5a373bfb67a26), Apache-2.0. Modified: compact subset of current entities and ambiguous-prefix handling.\n"+license;
await build({entryPoints:["src/main.ts"],bundle:true,platform:"browser",format:"cjs",external:["obsidian"],target:"es2020",outfile:"main.js",banner:{js:"/*\n"+notice.replace(/\*\//g,"* /")+"\n*/"},logLevel:"info"});
