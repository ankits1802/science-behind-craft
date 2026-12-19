# 0291. The MCP and judge prompts carry their own guards, and the page policy limits scripts and objects

Every successful MCP tool result ends with the quoted-material note. Signed-in MCP calls are also counted per
account, signed-out lookups per address, and `retrieve_facts` and the support check spend a lookup allowance.
The support judge sees a source's title and authors inside the quoted block.

Date: 2026-12-19. Status: accepted (the security audit of 19 December 2026). Session lifetime is not changed
here: decision 0255 stands, and a shorter session needs the owner's own word first.

## Context

A client that dropped the server instructions saw tool results with no marking, one grant could be multiplied
into many allowances, and a source title reached the judge as tag metadata.

## Choice

The note is added where a result is built, so no tool can leave it out. The per-account count shares the
connection's window, so connecting more clients does not widen it. The source line is collapsed to one line
inside the quoted block and the judge's prompt says it is never evidence.

## Follows

`docs/CORE_API.md` lists `mcp_account_attempt`.

The page policy allows these hosts beyond the site's own: accounts.google.com/gsi/ and challenges.cloudflare.com (scripts, styles, frames), fonts.googleapis.com (style-src, the craft pages' font stylesheet), fonts.gstatic.com (font-src, the font files), the media bucket and the ElevenLabs LiveKit hosts (connect-src). script-src carries 'wasm-unsafe-eval' for the meshopt decoder the 3D scans use.
