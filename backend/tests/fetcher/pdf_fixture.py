from __future__ import annotations

REPLACEMENT_CHARACTER = chr(0xFFFD)
TILDE_AS_LONE_SURROGATE = b"1 beginbfchar\n<7E> <D835>\nendbfchar\n"
TILDE_AND_CARET_AS_SURROGATE_PAIR = b"2 beginbfchar\n<7E> <D835>\n<5E> <DC00>\nendbfchar\n"
LONE_SURROGATE_DRAWN = "Alum fixes the red dye~Indigo needs a reduced vat."
LONE_SURROGATE_READ = f"Alum fixes the red dye{REPLACEMENT_CHARACTER}Indigo needs a reduced vat."


def _escaped(text: str) -> str:
    return text.replace("\\", "\\\\").replace("(", "\\(").replace(")", "\\)")


def pdf_with_pages(
    texts: list[str], *, title: str | None = None, author: str | None = None, created: str | None = None
) -> bytes:
    page_ids = [4 + 2 * index for index in range(len(texts))]
    objects: dict[int, bytes] = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: (
            "<< /Type /Pages /Kids ["
            + " ".join(f"{pid} 0 R" for pid in page_ids)
            + f"] /Count {len(texts)} >>"
        ).encode(),
        3: b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    }
    for page_id, text in zip(page_ids, texts, strict=True):
        stream = f"BT /F1 12 Tf 72 720 Td ({_escaped(text)}) Tj ET".encode("latin-1")
        objects[page_id] = (
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] "
            f"/Resources << /Font << /F1 3 0 R >> >> /Contents {page_id + 1} 0 R >>"
        ).encode()
        objects[page_id + 1] = b"<< /Length %d >>\nstream\n" % len(stream) + stream + b"\nendstream"
    info_id = None
    info = {"Title": title, "Author": author, "CreationDate": created}
    if any(info.values()):
        info_id = max(objects) + 1
        entries = " ".join(f"/{key} ({_escaped(value)})" for key, value in info.items() if value)
        objects[info_id] = f"<< {entries} >>".encode("latin-1")
    return _assembled(objects, info_id)


FORM_ENTRIES = "/Type /XObject /Subtype /Form /BBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >> >>"
IMAGE_ENTRIES = "/Type /XObject /Subtype /Image /Height 1 /ColorSpace /DeviceGray /BitsPerComponent 8"
PAGE_HEAD = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R >>"


def pdf_with_resources(
    text: str, *, form_text: str | None = None, image: bytes | None = None, to_unicode: bytes | None = None
) -> bytes:
    objects: dict[int, bytes] = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [4 0 R] /Count 1 >>",
        6: b"null",
        7: b"null",
        8: b"null",
    }
    drawing = f"BT /F1 12 Tf 72 720 Td ({_escaped(text)}) Tj ET"
    if form_text is not None:
        form = f"BT /F1 12 Tf 72 700 Td ({_escaped(form_text)}) Tj ET".encode("latin-1")
        objects[6] = _stream(form, FORM_ENTRIES)
        drawing += " /Fm1 Do"
    if image is not None:
        objects[7] = _stream(image, f"{IMAGE_ENTRIES} /Width {len(image)}")
        drawing += " q 10 0 0 10 0 0 cm /Im1 Do Q"
    unicode_map = ""
    if to_unicode is not None:
        objects[8] = _stream(to_unicode)
        unicode_map = " /ToUnicode 8 0 R"
    objects[3] = f"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica{unicode_map} >>".encode()
    objects[4] = f"{PAGE_HEAD} /XObject << /Fm1 6 0 R /Im1 7 0 R >> >> /Contents 5 0 R >>".encode()
    objects[5] = _stream(drawing.encode("latin-1"))
    return _assembled(objects, None)


TYPE1_PROGRAM_HEAD = (
    "%!PS-AdobeFont-1.0: KVPrint\n/Encoding 256 array\n0 1 255 {1 index exch /.notdef put} for\n"
)
TYPE1_PROGRAM_TAIL = "readonly def\ncurrentfile eexec\n"
DESCRIPTOR_ENTRIES = (
    "/Type /FontDescriptor /FontName /KVPrint /Flags 32 /FontBBox [0 0 1000 1000] /ItalicAngle 0 "
    "/Ascent 700 /Descent -200 /CapHeight 700 /StemV 80 /FontFile 7 0 R"
)


def pdf_with_differences(drawn: str, *, differences: dict[int, str], built_in: dict[int, str]) -> bytes:
    named = " ".join(f"{code} /{glyph}" for code, glyph in differences.items())
    encoding = f"<< /Type /Encoding /BaseEncoding /WinAnsiEncoding /Differences [{named}] >>"
    program = TYPE1_PROGRAM_HEAD + "".join(f"dup {code} /{glyph} put\n" for code, glyph in built_in.items())
    font_file = (program + TYPE1_PROGRAM_TAIL).encode("latin-1")
    objects: dict[int, bytes] = {
        1: b"<< /Type /Catalog /Pages 2 0 R >>",
        2: b"<< /Type /Pages /Kids [4 0 R] /Count 1 >>",
        3: f"<< /Type /Font /Subtype /Type1 /BaseFont /KVPrint /Encoding {encoding} /FontDescriptor 6 0 R >>".encode(),
        4: f"{PAGE_HEAD} >> /Contents 5 0 R >>".encode(),
        5: _stream(f"BT /F1 12 Tf 72 720 Td ({_escaped(drawn)}) Tj ET".encode("latin-1")),
        6: f"<< {DESCRIPTOR_ENTRIES} >>".encode(),
        7: _stream(font_file, f"/Length1 {len(font_file)} /Length2 0 /Length3 0"),
    }
    return _assembled(objects, None)


def _stream(data: bytes, entries: str = "") -> bytes:
    head = f"<< {entries} /Length {len(data)} >>" if entries else f"<< /Length {len(data)} >>"
    return head.encode() + b"\nstream\n" + data + b"\nendstream"


def _assembled(objects: dict[int, bytes], info_id: int | None) -> bytes:
    out = bytearray(b"%PDF-1.4\n")
    offsets: dict[int, int] = {}
    for number in sorted(objects):
        offsets[number] = len(out)
        out += b"%d 0 obj\n" % number + objects[number] + b"\nendobj\n"
    xref_at = len(out)
    size = max(objects) + 1
    out += b"xref\n0 %d\n0000000000 65535 f \n" % size
    for number in range(1, size):
        out += b"%010d 00000 n \n" % offsets[number]
    trailer = f"<< /Size {size} /Root 1 0 R" + (f" /Info {info_id} 0 R" if info_id else "") + " >>"
    out += b"trailer\n" + trailer.encode() + b"\nstartxref\n%d\n%%%%EOF\n" % xref_at
    return bytes(out)
