#!/usr/bin/env python3
"""Regenerate src/data/faq.ts word for word from the app's InfoContent.kt.

Usage: python3 scripts/faq-from-app.py [path to the app checkout, default ../SmartFirewall_MVP]
Run it after the app's FAQ changes, and check the diff.
"""
import json, re, sys
from pathlib import Path

app = Path(sys.argv[1] if len(sys.argv) > 1 else "../SmartFirewall_MVP")
pkg = app / "app/src/main/java/com/vanterrixlabs/smartfirewall"
src = (pkg / "InfoContent.kt").read_text()
entitlement = (pkg / "Entitlement.kt").read_text()

constants = {name: re.search(rf"{name} = (\d+)", entitlement).group(1) for name in ("FREE_APP_LIMIT", "PRO_TRIAL_DAYS")}
phrases = re.findall(r'^\s*[A-Z_]+\("[^"]*", "([^"]*)"\)', entitlement, re.M)
pro_sentence = phrases[0] if len(phrases) < 2 else ", ".join(phrases[:-1]) + " and " + phrases[-1]

def kotlin_string(s):
    text = "".join(re.findall(r'"((?:[^"\\]|\\.)*)"', s)).replace('\\"', '"')
    for name, value in constants.items():
        text = text.replace(f"${name}", value)
    return text.replace("${proFeaturesSentence()}", pro_sentence)

body = src[src.index("internal val faqGroups"):src.index("internal object AboutContent")]
groups = []
for g in re.split(r"FaqGroup\(\s*", body)[1:]:
    items = [
        {"question": kotlin_string(q), "answer": kotlin_string(a)}
        for q, a in re.findall(r'Faq\(\s*(".*?"),\s*((?:".*?"\s*(?:\+\s*)?)+)\s*\)', g, re.S)
    ]
    groups.append({"title": re.match(r'"([^"]*)"', g).group(1), "items": items})

if "$" in json.dumps(groups):
    sys.exit("An unexpanded Kotlin template remains; teach this script about it.")

out = "// Generated word for word from faqGroups in the app's InfoContent.kt by scripts/faq-from-app.py. Don't edit by hand.\n"
out += "export const faqGroups: { title: string; items: { question: string; answer: string }[] }[] = "
out += json.dumps(groups, indent=2, ensure_ascii=False) + ";\n"
Path("src/data/faq.ts").write_text(out)
print(", ".join(f"{g['title']}: {len(g['items'])}" for g in groups))
