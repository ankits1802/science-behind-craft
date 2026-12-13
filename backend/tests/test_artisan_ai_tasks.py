from app.providers.catalogue import (
    PUBLIC_TEXT_TASKS,
    AiProvider,
    AiTask,
    allows_data,
)


def test_a_conversation_never_reaches_a_public_text_provider() -> None:
    for task in (AiTask.INTERVIEW, AiTask.TESTIMONY):
        assert task not in PUBLIC_TEXT_TASKS
        assert not allows_data(AiProvider.DEEPSEEK, task)
