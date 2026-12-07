#!/usr/bin/env python3
"""Read a Figma file's comments (read-only) — the Figma MCP has no comments tool; the REST API does,
on every plan. Needs a personal access token (scopes: file_comments:read, file_content:read) in
~/.config/figma/token or $FIGMA_TOKEN.

  figma-comments.py <file key or URL>            open threads, grouped by page → frame
  figma-comments.py <file key or URL> --all      include resolved threads
  figma-comments.py <file key or URL> --json     raw API response
  figma-comments.py <file key or URL> --in "Contracten v2"
                                                 only threads whose page › section › frame path contains it
"""
import json, os, re, sys, urllib.request, urllib.error
from collections import defaultdict

API = "https://api.figma.com/v1"


def token():
    t = os.environ.get("FIGMA_TOKEN")
    if not t:
        p = os.path.expanduser("~/.config/figma/token")
        if os.path.exists(p):
            t = open(p).read().strip()
    if not t:
        sys.exit("No Figma token: put one in ~/.config/figma/token (chmod 600) or $FIGMA_TOKEN.")
    return t


def get(path):
    req = urllib.request.Request(API + path, headers={"X-Figma-Token": token()})
    try:
        with urllib.request.urlopen(req) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        sys.exit(f"Figma API {e.code} on {path.split('?')[0]}: {e.read().decode()[:300]}")


def file_key(arg):
    m = re.search(r"figma\.com/(?:design|file|board|proto)/([A-Za-z0-9]+)", arg)
    return m.group(1) if m else arg


def locate(key, node_ids):
    """node id → (page name, frame path) via the file tree trimmed to those nodes' ancestors."""
    if not node_ids:
        return {}
    doc = get(f"/files/{key}?ids={','.join(sorted(node_ids))}")["document"]  # no depth: it would cut the ancestor path
    found = {}

    def walk(node, trail):
        trail = trail + [node]
        if node["id"] in node_ids:
            page = trail[1]["name"] if len(trail) > 1 else "?"
            found[node["id"]] = (page, " › ".join(n["name"] for n in trail[2:]) or page)
        for c in node.get("children", []):
            walk(c, trail)

    walk(doc, [])
    # Nodes not in the tree (deleted since) — ask for their names directly.
    missing = node_ids - found.keys()
    if missing:
        nodes = get(f"/files/{key}/nodes?ids={','.join(sorted(missing))}&depth=0")["nodes"]
        for nid, n in nodes.items():
            found[nid] = ("?", n["document"]["name"] if n else "(deleted node)")
    return found


def main():
    argv = sys.argv[1:]
    within = None
    if "--in" in argv:
        i = argv.index("--in")
        within = argv[i + 1].lower()
        del argv[i:i + 2]
    args = [a for a in argv if not a.startswith("--")]
    if not args:
        sys.exit(__doc__)
    key = file_key(args[0])
    data = get(f"/files/{key}/comments")
    if "--json" in sys.argv:
        print(json.dumps(data, indent=2, ensure_ascii=False))
        return

    comments = data["comments"]
    roots = [c for c in comments if not c.get("parent_id")]
    replies = defaultdict(list)
    for c in comments:
        if c.get("parent_id"):
            replies[c["parent_id"]].append(c)
    if "--all" not in sys.argv:
        roots = [c for c in roots if not c.get("resolved_at")]

    def node_of(c):
        return (c.get("client_meta") or {}).get("node_id")

    where = locate(key, {node_of(c) for c in roots if node_of(c)})
    groups = defaultdict(list)
    for c in roots:
        place = where.get(node_of(c), ("(not pinned to a frame)", ""))
        if within and within not in " › ".join(place).lower():
            continue
        groups[place].append(c)
    roots = [c for g in groups.values() for c in g]

    print(f"{len(roots)} {'threads' if '--all' in sys.argv else 'open threads'} · {key}\n")
    for (page, frame) in sorted(groups):
        print(f"## {page}" + (f" › {frame}" if frame else ""))
        for c in sorted(groups[(page, frame)], key=lambda c: c["created_at"]):
            state = " [resolved]" if c.get("resolved_at") else ""
            print(f"- #{c.get('order_id', '?')} {c['user']['handle']} · {c['created_at'][:10]}{state}")
            print(f"  {c['message'].strip()}".replace("\n", "\n  "))
            for r in sorted(replies[c["id"]], key=lambda r: r["created_at"]):
                print(f"    ↳ {r['user']['handle']} · {r['created_at'][:10]}: {r['message'].strip()}".replace("\n", "\n      "))
        print()


if __name__ == "__main__":
    main()
