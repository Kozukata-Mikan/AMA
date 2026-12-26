"""An update must give the same files as a clean install, without a launcher."""
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from package import write_update


class OverlayTest(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.base, self.full, self.patch = [root / f"{s}.zip" for s in ("old", "new", "patch")]
        self.files = {
            "AMA/AMA.exe": b"electron", "AMA/version": b"45.5.0", "AMA/locales/ja.pak": b"ja",
            "AMA/使用说明.txt": b"readme", "AMA/THREE-LICENSE.txt": b"license",
            "AMA/resources/app/main.cjs": b"main", "AMA/resources/app/preload.cjs": b"preload",
            "AMA/resources/app/package.json": b"{}", "AMA/resources/app/web/index.html": b"new",
            "AMA/resources/app/web/js/new.js": b"added",
        }
        self.save(self.full, self.files)
        self.old = {**self.files, "AMA/resources/app/web/index.html": b"old"}
        del self.old["AMA/resources/app/web/js/new.js"]

    @staticmethod
    def save(path, entries):
        with ZipFile(path, "w") as z:
            for name, payload in entries.items():
                z.writestr(name, payload)

    def test_overlay(self):
        self.save(self.base, self.old)
        write_update(self.full, self.patch, [self.base])
        with ZipFile(self.patch) as z:
            additions = {name: z.read(name) for name in z.namelist()}
            self.assertFalse({"AMA/AMA.exe", "AMA/version", "AMA/locales/ja.pak"} & additions.keys())
            self.assertEqual({**self.old, **additions}, self.files)

    def test_rejects_extra_files_and_wrong_runtime(self):
        for name in ("AMA/resources/app/obsolete.js", "AMA/AMA.exe"):
            with self.subTest(name=name):
                self.save(self.base, {**self.old, name: b"obsolete"})
                with self.assertRaises(ValueError):
                    write_update(self.full, self.patch, [self.base])
                self.assertFalse(self.patch.exists())
