"""Register a Creator Pro offline lesson and copy it into an app build."""

import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import tempfile
import zipfile

ROOT = Path(__file__).resolve().parent
LESSONS = ROOT / "lessons"
AUDIO_EXTENSIONS = {"mp3", "m4a", "aac", "mp4", "wav", "flac"}
ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9_-]{0,127}")


def validate_lesson(lesson):
    if lesson.get("schema") != "panduri-song" or not ID.fullmatch(lesson.get("id", "")):
        raise ValueError("Invalid offline lesson ID or schema")
    if len(lesson.get("beats", [])) < 3 or not lesson.get("creator", {}).get("pro"):
        raise ValueError("Expected a Creator Pro lesson with a beat map")


def register_bundle(bundle, lessons=LESSONS):
    with zipfile.ZipFile(bundle) as archive:
        entries = archive.infolist()
        data = archive.getinfo("lesson.json")
        if data.file_size > 16 * 1024 * 1024:
            raise ValueError("Lesson chart exceeds 16 MiB")
        lesson = json.loads(archive.read(data))
        validate_lesson(lesson)
        audio = [entry for entry in entries if entry.filename != "lesson.json"]
        if len(entries) != 1 + len(audio) or len(audio) > 1:
            raise ValueError("Expected lesson.json and one optional reference recording")
        if audio:
            reference = audio[0]
            stem, _, ext = reference.filename.partition(".")
            if stem != "reference" or ext not in AUDIO_EXTENSIONS or not reference.file_size:
                raise ValueError("Invalid reference recording")
        lesson.pop("bundledAudio", None)
        destination = lessons / "bundled" / lesson["id"]
        destination.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory(dir=destination) as temp_dir:
            staging = Path(temp_dir)
            if audio:
                source = staging / reference.filename
                hash_value = hashlib.sha256()
                with archive.open(reference) as src, source.open("wb") as output:
                    while block := src.read(1024 * 1024):
                        hash_value.update(block)
                        output.write(block)
                name = f"reference-{hash_value.hexdigest()[:16]}.{ext}"
                source.replace(destination / name)
                lesson["bundledAudio"] = name
            chart_file = staging / "lesson.json"
            chart_file.write_text(json.dumps(lesson, ensure_ascii=False), encoding="utf-8")
            chart_file.replace(destination / "lesson.json")
        return destination


def include_bundled_lessons(output, lessons=LESSONS):
    charts = sorted((lessons / "bundled").glob("*/lesson.json"))
    if not charts:
        return
    output = Path(output)
    index_file = output / "songs.json"
    index = json.loads(index_file.read_text(encoding="utf-8")) if index_file.exists() else {
        "schema": "panduri-songs", "v": 1, "songs": []
    }
    songs = {song["id"]: song for song in index["songs"]}
    for chart in charts:
        lesson = json.loads(chart.read_text(encoding="utf-8"))
        validate_lesson(lesson)
        lesson_id = lesson["id"]
        if chart.parent.name != lesson_id:
            raise ValueError(f"Lesson directory must match {lesson_id}")
        audio = lesson.get("bundledAudio")
        if audio:
            if not re.fullmatch(r"reference-[a-f0-9]{16}\.(?:mp3|m4a|aac|mp4|wav|flac)", audio):
                raise ValueError(f"Invalid bundled recording path for {lesson_id}")
            relative = Path("bundled") / lesson_id / audio
            target = output / relative
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(chart.parent / audio, target)
            lesson["bundledAudio"] = (Path("lessons") / relative).as_posix()
        lesson["bundled"] = True
        songs[lesson_id] = lesson
    index["songs"] = list(songs.values())
    index_file.write_text(json.dumps(index, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("bundle", type=Path)
    args = parser.parse_args()
    try:
        print(register_bundle(args.bundle))
    except (ValueError, OSError, KeyError, zipfile.BadZipFile) as error:
        parser.exit(1, f"{error}\n")
