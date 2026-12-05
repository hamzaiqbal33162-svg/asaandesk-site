#!/usr/bin/env python3
"""Validate or reapply the audited static-export fixes without guessing new builds.

Default: read-only validation. --apply accepts only the recorded original or
patched hashes. All files are preflighted before any writes. A changed source
build requires porting and testing the fixes, then updating the manifest.
"""
import argparse
import hashlib
import json
from pathlib import Path


def inspect(root):
    manifest = Path(__file__).resolve().parents[1] / 'maintenance/audit-20261205/overlay.json'
    entries = json.loads(manifest.read_text())['files']
    rows, pending = [], []
    for entry in entries:
        path = root / entry['path']
        original = path.read_text() if path.is_file() else None
        digest = hashlib.sha256(original.encode()).hexdigest() if original is not None else None
        state = ('patched' if digest == entry['after_sha256'] else
                 'original' if digest == entry['before_sha256'] else 'unknown')
        rows.append({'path': entry['path'], 'state': state})
        if state == 'original':
            updated = original
            for edit in reversed(entry['edits']):
                updated = updated[:edit['start']] + edit['text'] + updated[edit['end']:]
            assert hashlib.sha256(updated.encode()).hexdigest() == entry['after_sha256']
            pending.append((path, updated))
    return rows, pending


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('export', type=Path, nargs='?', default=Path('.'))
    parser.add_argument('--apply', action='store_true')
    args = parser.parse_args()
    rows, pending = inspect(args.export)
    if args.apply and not any(row['state'] == 'unknown' for row in rows):
        for path, updated in pending:
            temp = path.with_name(path.name + '.audit-tmp')
            temp.write_text(updated)
            temp.replace(path)
        rows, _ = inspect(args.export)
    passed = all(row['state'] == 'patched' for row in rows)
    print(json.dumps({'passed': passed, 'files': rows}, indent=2))
    return 0 if passed else 1


if __name__ == '__main__':
    raise SystemExit(main())
