const { spawn } = require("child_process");
const { platform } = require("process");

const npm = platform === "win32" ? "npm.cmd" : "npm";
const command = `${npm} run dev --workspace frontend`;
const child = spawn(command, {
  stdio: ["ignore", "pipe", "pipe"],
  shell: true
});

let opened = false;
const urlRegex = /Local:\s*(https?:\/\/[^\s]+)/;

function openUrl(url) {
  if (opened) return;
  opened = true;

  let command;
  if (platform === "win32") {
    command = `start "" "${url}"`;
  } else if (platform === "darwin") {
    command = `open "${url}"`;
  } else {
    command = `xdg-open "${url}"`;
  }

  const openerProcess = spawn(command, { shell: true, stdio: "ignore", detached: true });
  openerProcess.unref();
}

function handleOutput(data) {
  const text = data.toString();
  process.stdout.write(text);

  if (!opened) {
    const match = text.match(urlRegex);
    if (match) {
      openUrl(match[1]);
    }
  }
}

child.on("error", (error) => {
  console.error("Failed to start frontend dev server:", error.message);
  process.exit(1);
});

child.stdout.on("data", handleOutput);
child.stderr.on("data", handleOutput);
child.on("exit", (code) => {
  process.exit(code);
});

process.on("SIGINT", () => {
  child.kill("SIGINT");
  process.exit();
});
