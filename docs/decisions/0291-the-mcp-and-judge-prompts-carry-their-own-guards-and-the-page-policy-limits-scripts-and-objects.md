# 0291. The MCP and judge prompts carry their own guards, and the page policy limits scripts and objects

Every successful MCP tool result ends with the quoted-material note. Signed-in MCP calls are also counted per
account, signed-out lookups per address, and `retrieve_facts` and the support check spend a lookup allowance.
The support judge sees a source's title and authors inside the quoted block.

Date: 2026-12-19. Status: accepted (the security audit of 19 December 2026). Session lifetime is not changed
here: decision 0255 stands, and a shorter session needs the owner's own word first. It amends [decision 0111](0111-fewer-mcp-tools.md) (the data note is no longer said once: it also ends every successful tool result), [decision 0279](0279-the-support-gate-refuses-without-a-judge-only-what-holds-whatever-a-long-quote-says.md), items 2 and 3, and [decision 0288](0288-the-support-gate-after-the-fact-audit-a-bare-figure-a-source-s-own-year-one-source-a-claim-and-a-kept-limit.md), item 3 (a quote's label keeps its number and its source's number; the title, authors and publisher are on a source line inside the quoted block).

## Context

A client that dropped the server instructions saw tool results with no marking, one grant could be multiplied
into many allowances, and a source title reached the judge as tag metadata.

## Choice

The note is added where a result is built, so no tool can leave it out. The per-account count shares the
connection's window, so connecting more clients does not widen it. The source line is collapsed to one line
inside the quoted block and the judge's prompt says it is never evidence.

A hosted client reaches the server from its vendor's addresses, so its signed-out users share one address's 20
searches and 60 reads an hour; signing in lifts it. The owner chose to keep this share on 19 December 2026.

## Follows

`docs/CORE_API.md` lists `mcp_account_attempt`.

The page policy allows these hosts beyond the site's own: accounts.google.com/gsi/ (scripts, styles, frames) and challenges.cloudflare.com (scripts, frames), fonts.googleapis.com (style-src, the craft pages' font stylesheet), fonts.gstatic.com (font-src, the font files), the media bucket and the ElevenLabs LiveKit hosts (connect-src). script-src carries 'wasm-unsafe-eval' for the meshopt decoder the 3D scans use.
