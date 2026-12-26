"""Build Windows x64 and its drag-free overlay from the same application files."""
import argparse
import hashlib
import sys
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

desktop = Path(__file__).resolve().parent
root = desktop.parents[1]
app = "AMA/resources/app/"
notes = {"AMA/使用说明.txt", "AMA/THREE-LICENSE.txt"}
runtime_sha256 = "20155c8b8aa5b1f575f3757bdf21490e0bac2f19a65a26ce9ba99bcf9f2c69bd"


def write_application(out):
    for name in ["main.cjs", "preload.cjs", "package.json"]:
        out.write(desktop / name, app + name)
    for base in ["index.html", "css", "js", "data", "tactical-map", "docs"]:
        entry = root / base
        for item in sorted(entry.rglob("*")) if entry.is_dir() else [entry]:
            if item.is_file():
                out.write(item, app + "web/" + item.relative_to(root).as_posix())
    out.write(desktop / "README.txt", "AMA/使用说明.txt")
    out.write(root / "prototype/terrain/node_modules/three/LICENSE", "AMA/THREE-LICENSE.txt")


def write_full(runtime_path, output):
    if hashlib.sha256(runtime_path.read_bytes()).hexdigest() != runtime_sha256:
        sys.exit("Electron checksum mismatch")
    with ZipFile(runtime_path) as runtime, ZipFile(output, "x", ZIP_DEFLATED, compresslevel=5) as out:
        for member in runtime.infolist():
            if member.filename == "resources/default_app.asar":
                continue
            dest = "AMA.exe" if member.filename == "electron.exe" else member.filename
            out.writestr("AMA/" + dest, runtime.read(member))
        write_application(out)


def files(archive):
    paths = [item.filename for item in archive.infolist() if not item.is_dir()]
    if len(paths) != len({name.casefold() for name in paths}):
        raise ValueError(f"Duplicate Windows paths in {archive.filename}")
    return set(paths)


def write_update(full_path, output, bases=()):
    # Extracting into an existing folder can replace or add, never remove.
    # Reject incompatible bases before creating any update archive.
    with ZipFile(full_path) as full:
        target = files(full)
        overlay = {name for name in target if name.startswith(app)} | notes
        required = notes | {"AMA/AMA.exe", "AMA/version", app + "web/index.html",
                            app + "main.cjs", app + "preload.cjs", app + "package.json"}
        if not required <= target:
            raise ValueError("Incomplete Windows distribution")
        for path in bases:
            with ZipFile(path) as base:
                original = files(base)
                extra = original - target
                if extra:
                    raise ValueError(f"{path}: stale files would remain, e.g. {min(extra)}")
                for name in sorted(target - overlay):
                    if name not in original or base.read(name) != full.read(name):
                        raise ValueError(f"{path}: incompatible runtime file {name}")
        with ZipFile(output, "x", ZIP_DEFLATED, compresslevel=5) as update:
            for name in sorted(overlay):
                update.writestr(name, full.read(name))


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("runtime", type=Path, help="Electron v45.5.0 win32-x64 zip")
    parser.add_argument("output", type=Path)
    parser.add_argument("--update-output", type=Path, help="Additional overwrite ZIP")
    parser.add_argument("--verify-base", type=Path, action="append", default=[],
                        help="Verify overlay against a previous Windows x64 ZIP (repeatable)")
    args = parser.parse_args()
    if args.verify_base and not args.update_output:
        parser.error("--verify-base requires --update-output")
    write_full(args.runtime, args.output)
    if args.update_output:
        write_update(args.output, args.update_output, args.verify_base)


if __name__ == "__main__":
    main()
