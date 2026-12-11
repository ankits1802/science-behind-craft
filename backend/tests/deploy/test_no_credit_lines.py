import os
import subprocess
import sys
from pathlib import Path

import pytest

from .fake_box import REPO
from .git_history import GIT_ENV, git

pytestmark = pytest.mark.skipif(
    sys.platform == "win32", reason="the check runs under Linux bash on the runner"
)

CHECK = REPO / ".github" / "scripts" / "no_credit_lines.sh"
TOOL_TRAILER = "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
PERSON_TRAILER = "Co-authored-by: A Potter <potter@example.org>"
TOOL_FOOTER = "🤖 Generated with [Claude Code](https://claude.com/claude-code)"
REFUSED = "::error::a commit credits a co-author or a tool (ground rule 12, decision 0274): "


def history(root: Path, *messages: str) -> Path:
    root.mkdir(parents=True, exist_ok=True)
    git(root, "init", "-q", "-b", "main", "work")
    work = root / "work"
    for n, message in enumerate(messages):
        (work / f"note-{n}.md").write_text(f"{n}\n", encoding="utf-8")
        git(work, "add", "-A")
        git(work, "commit", "-q", "-m", message)
    return work


def checked(work: Path, description: str = "") -> subprocess.CompletedProcess[str]:
    return subprocess.run(
        ["bash", str(CHECK)],
        cwd=work,
        env={**os.environ, **GIT_ENV, "PULL_REQUEST_BODY": description},
        capture_output=True,
        text=True,
        timeout=60,
        check=False,
    )


def test_a_history_and_a_description_that_credit_no_co_author_or_tool_pass(tmp_path: Path) -> None:
    work = history(
        tmp_path,
        "Kilns: the updraft kiln",
        "Bump anthropic from 2.12.0 to 2.17.0\n\nUpdates `anthropic` from 2.12.0 to 2.17.0",
        "Glazes\n\nSigned-off-by: dependabot[bot] <support@github.com>",
    )
    done = checked(work, "Adds the kiln notes; the anthropic SDK is pinned.")
    assert done.returncode == 0, done.stdout + done.stderr


@pytest.mark.parametrize("trailer", [TOOL_TRAILER, PERSON_TRAILER])
def test_a_commit_carrying_a_co_author_trailer_fails_by_its_id(tmp_path: Path, trailer: str) -> None:
    work = history(tmp_path, "Kilns", f"Glazes\n\n{trailer}", "Clays")
    credited = git(work, "rev-parse", "HEAD~1")
    done = checked(work)
    assert done.returncode == 1
    assert done.stdout.splitlines() == [f"{REFUSED}{credited} Glazes"]


def test_a_generated_with_footer_fails_in_a_commit(tmp_path: Path) -> None:
    assert checked(history(tmp_path, f"Kilns\n\n{TOOL_FOOTER}")).returncode == 1


def test_a_generated_with_footer_fails_in_a_description(tmp_path: Path) -> None:
    described = checked(history(tmp_path, "Kilns"), f"Adds the kilns.\n\n{TOOL_FOOTER}")
    assert described.returncode == 1
    assert "the pull request's description credits a co-author or a tool" in described.stdout
