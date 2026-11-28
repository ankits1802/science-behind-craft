# Setting up a machine for the nightly craft run

Do this once per machine. The same steps let a contributor run it on their own machine, under their own accounts.

1. **Install** Git, the GitHub CLI (`gh`), Node.js and Claude Code. Clone `cxacraftecosystem-ui/KalaVigyan`. The script expects it at `C:\dev\IIT\science-behind-craft`; pass `-Repo` otherwise.
2. **Sign in to Claude Code** with the account that will run the nights (the owner's nightly machine uses its own account): run `claude`, then `/login`.
3. **Add the KalaVigyan MCP server and sign in once.** Run:

   ```
   claude mcp add --transport http --scope user kalavigyan https://d89rsltpszebp.cloudfront.net/api/mcp
   ```

   Then, in `claude`, run `/mcp` and authenticate with a KalaVigyan account that may contribute. A connection lasts a year from its last use (decision 0255).
4. **Sign in to GitHub** with `gh auth login`, as an account with push access to the repository. Set `git config user.name` and `user.email`.
5. **For rendering at review:** in `frontend`, run `npm ci`, then `npx playwright install chromium`.
6. **Schedule it** for 01:00 every night, in PowerShell:

   ```
   schtasks /Create /TN "KalaVigyan nightly craft" /SC DAILY /ST 01:00 /TR "powershell -NoProfile -ExecutionPolicy Bypass -File C:\dev\IIT\science-behind-craft\.claude\craft-memory\runner\run-nightly.ps1"
   ```

   Run it once by hand first and read the log in `%USERPROFILE%\kalavigyan-nightly-logs`.

The run asks nothing of a person. It stops before the usage limit, and the next night resumes from the craft's `state.md`. Pages reach the owner as draft pull requests named `Custom monograph: <Craft>`.
