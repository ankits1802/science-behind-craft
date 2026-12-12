import uuid
from datetime import datetime

from sqlalchemy import Boolean, CheckConstraint, DateTime, Index, Integer, String, Text, func
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column

from .base import Base, one_of, uuid_pk
from .enums import RELIABILITIES

__all__ = ["MERGE_JOINS", "SourceMerge"]

MERGE_JOINS = ("DOI", "URL")
GRADE_CHARS = 1
JOIN_CHARS = 3
DOI_CHARS = 255


class SourceMerge(Base):
    __tablename__ = "SourceMerge"

    id: Mapped[uuid.UUID] = uuid_pk()
    fromId: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), nullable=False)
    intoId: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), nullable=False)
    fromUrl: Mapped[str | None] = mapped_column(Text)
    intoUrl: Mapped[str | None] = mapped_column(Text)
    fromDoi: Mapped[str | None] = mapped_column(String(DOI_CHARS))
    intoDoi: Mapped[str | None] = mapped_column(String(DOI_CHARS))
    fromGrade: Mapped[str] = mapped_column(String(GRADE_CHARS), nullable=False)
    intoGrade: Mapped[str] = mapped_column(String(GRADE_CHARS), nullable=False)
    grade: Mapped[str] = mapped_column(String(GRADE_CHARS), nullable=False)
    joinedBy: Mapped[str] = mapped_column(String(JOIN_CHARS), nullable=False)
    rule: Mapped[str] = mapped_column(Text, nullable=False)
    citations: Mapped[int] = mapped_column(Integer, nullable=False)
    chunks: Mapped[int] = mapped_column(Integer, nullable=False)
    chunksKept: Mapped[bool] = mapped_column(Boolean, nullable=False)
    mergedAt: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )

    __table_args__ = (
        CheckConstraint(one_of("fromGrade", RELIABILITIES), name="fromGrade"),
        CheckConstraint(one_of("intoGrade", RELIABILITIES), name="intoGrade"),
        CheckConstraint(one_of("grade", RELIABILITIES), name="grade"),
        CheckConstraint(one_of("joinedBy", MERGE_JOINS), name="joinedBy"),
        CheckConstraint('"citations" >= 0 AND "chunks" >= 0', name="counts"),
        Index(None, "fromId"),
        Index(None, "intoId"),
    )
