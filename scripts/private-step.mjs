// Run one private build command of the new app (LuminaSoft-br/new-flattapp) without printing its output.
//
// Usage: node scripts/private-step.mjs <stage> <working-directory> <command> [arguments...]
//
// The public log shows only "<stage>: started/completed/failed". On failure, with FLATT_ENCRYPTED_DIAGNOSTICS=1, the
// last 2 MiB of output are encrypted to resources/build-diagnostics-public.pem (see docs/publication.md).
import { resolve } from "node:path";
import { runPrivateCommand } from "./private-command.mjs";

const [stage, cwd, command, ...args] = process.argv.slice(2);
if (!stage || !cwd || !command) {
  console.error("usage: private-step.mjs <stage> <working-directory> <command> [arguments...]");
  process.exit(2);
}

try {
  await runPrivateCommand(stage, command, args, { cwd: resolve(cwd) });
} catch (error) {
  console.error(error instanceof Error ? error.message : `Private stage ${stage} failed`);
  process.exit(1);
}
