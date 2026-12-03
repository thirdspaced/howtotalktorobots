"""Rebuild the tested extension from source and verified release inputs. Python 3.9+."""
import argparse
from contextlib import ExitStack
from hashlib import sha256
import io
import json
from pathlib import Path
import tarfile
import time
from urllib.request import urlopen
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent
VERSIONS = {"pdfjs-dist": "5.6.205", "tesseract.js": "7.0.0", "tesseract.js-core": "7.0.0"}
ENGLISH = ("https://raw.githubusercontent.com/tesseract-ocr/tessdata_fast/"
           "87416418657359cb625c412a48b6e1d6d41c29bd/eng.traineddata")


def fetch(url):
    for attempt in range(3):
        try:
            with urlopen(url, timeout=90) as response:
                return response.read()
        except OSError:
            if attempt == 2:
                raise
            time.sleep(2 ** attempt)


def build(output, node_modules=None, english_model=None):
    entries = json.loads((ROOT / "release-inputs.json").read_text())
    output.parent.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(".partial")
    try:
        with ExitStack() as stack:
            inputs = {}
            if not node_modules:
                for name, version in VERSIONS.items():
                    url = f"https://registry.npmjs.org/{name}/-/{name}-{version}.tgz"
                    inputs[name] = stack.enter_context(tarfile.open(fileobj=io.BytesIO(fetch(url)), mode="r:gz"))
            english = english_model.read_bytes() if english_model else fetch(ENGLISH)
            with ZipFile(temporary, "w") as archive:
                for name, spec in entries.items():
                    package, path = spec["from"].split("/", 1)
                    if package == "local":
                        data = (ROOT / path).read_bytes()
                    elif package == "tessdata":
                        data = english
                    elif node_modules:
                        data = (node_modules / package / path).read_bytes()
                    else:
                        # Read only listed files; never unpack a third-party tarball onto disk.
                        data = inputs[package].extractfile("package/" + path).read()
                    if sha256(data).hexdigest() != spec["sha256"]:
                        raise ValueError(f"Release input differs from the tested package: {name}")
                    entry = ZipInfo(name, tuple(spec["date"]))
                    entry.create_system = 3
                    entry.external_attr = spec["attr"]
                    archive.writestr(entry, data, compress_type=ZIP_DEFLATED)
        temporary.replace(output)
    finally:
        temporary.unlink(missing_ok=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=Path("Page-to-Markdown-v1.1.0.zip"))
    parser.add_argument("--node-modules", type=Path, help="Optional existing directory with the three pinned npm packages")
    parser.add_argument("--english-model", type=Path, help="Optional local copy of the pinned English traineddata file")
    args = parser.parse_args()
    build(args.output, args.node_modules, args.english_model)
