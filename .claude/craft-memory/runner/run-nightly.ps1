# One nightly craft run: Claude Code headless, the kalavigyan-craft-monograph skill, one craft taken forward.
# Set up once per machine as runner/SETUP.md says; Windows Task Scheduler runs it every night.

param(
    [string]$Repo = "C:\dev\IIT\science-behind-craft",
    [string]$Logs = "$env:USERPROFILE\kalavigyan-nightly-logs"
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path $Logs | Out-Null
$stamp = Get-Date -Format "yyyy-MM-dd_HHmm"
$log = Join-Path $Logs "run-$stamp.json"

Set-Location $Repo
git checkout main
git pull --ff-only

$prompt = @'
Load the kalavigyan-craft-monograph skill and do one nightly run exactly as it says: sync, resume or claim one craft, take it forward one phase or as far as the budget allows, save its state and memory, push its branch, and stop cleanly before the usage limit. Report the craft, the phase reached, the pull request if any, and the tokens and minutes used.
'@

$allowed = @(
    "Read", "Write", "Edit", "Glob", "Grep", "Skill", "Agent", "WebSearch", "WebFetch",
    "Bash(git *)", "Bash(gh *)", "Bash(npx playwright *)", "Bash(node *)",
    "mcp__kalavigyan__*"
) -join ","

claude -p $prompt --model opus --allowedTools $allowed --output-format json | Out-File -Encoding utf8 $log
git checkout main
