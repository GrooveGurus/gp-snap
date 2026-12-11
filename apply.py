#!/usr/bin/env python3
"""GP-Snap: build a release from Valeton's official firmware and a GP-Snap patch.

    python apply.py GP-200_USB_Firmware_V1.8.2.bin gp-snap-1.0.0-V182.patch

Python 3 standard library only. The firmware never leaves your computer, and the output is written only if its
sha256 matches the release the team tested.

Patch format 1 (`.patch`): a zlib stream holding
    "GSP1"                       magic
    u32 LE  n                    header length
    n bytes                      JSON header: format, mod, version, about, original {sha256, size}, package {sha256, size}
    operations, until the end:
      0x00 u32 offset u32 n      COPY: n bytes of the official firmware from `offset`
      0x01 u32 n  n bytes        DATA: n new bytes (GP-Snap's own)
The output is the concatenation of the operations.

GPL-3.0-or-later. Unofficial mod, not affiliated with Valeton. Use at your own risk.
"""
import hashlib
import json
import struct
import sys
import zlib
from pathlib import Path

MAGIC = b"GSP1"
FORMAT = 1
COPY, DATA = 0, 1


def fail(message: str) -> None:
    sys.exit(f"error: {message}")


def apply_patch(official: bytes, patch: bytes) -> tuple[bytes, dict]:
    try:
        body = zlib.decompress(patch)
    except zlib.error:
        fail("the patch file is corrupted")
    if body[:4] != MAGIC:
        fail("this is not a GP-Snap patch")
    (n,) = struct.unpack_from("<I", body, 4)
    header = json.loads(body[8:8 + n])
    if header.get("format") != FORMAT:
        fail(f"patch format {header.get('format')} is newer than this script; download it again")
    if hashlib.sha256(official).hexdigest() != header["original"]["sha256"]:
        fail("this is not the expected official firmware (sha256 differs). "
             "Download GP-200_USB_Firmware_V1.8.2.bin from Valeton and use it unmodified")
    out = bytearray()
    i = 8 + n
    while i < len(body):
        if body[i] == COPY:
            _, offset, size = struct.unpack_from("<BII", body, i)
            out += official[offset:offset + size]
            i += 9
        elif body[i] == DATA:
            _, size = struct.unpack_from("<BI", body, i)
            out += body[i + 5:i + 5 + size]
            i += 5 + size
        else:
            fail("the patch file is corrupted")
    if hashlib.sha256(out).hexdigest() != header["package"]["sha256"]:
        fail("the result does not match the tested release; nothing was written")
    return bytes(out), header


def main(argv: list[str]) -> None:
    if len(argv) != 3:
        sys.exit(__doc__)
    for path, what in ((argv[1], "official firmware"), (argv[2], "patch")):
        if not Path(path).is_file():
            fail(f"{what} not found: {path}")
    official, patch = Path(argv[1]).read_bytes(), Path(argv[2]).read_bytes()
    data, header = apply_patch(official, patch)
    output = Path(argv[2]).with_suffix(".bin")
    output.write_bytes(data)
    print(f"{header.get('about', '')}: {output} ({len(data)} bytes, sha256 ok)")
    print("Flash it with Valeton's official update program.")


if __name__ == "__main__":
    main(sys.argv)
