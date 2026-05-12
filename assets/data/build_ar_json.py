#!/usr/bin/env python3
"""Merge ar-parts/*.json into a single ar.json"""
import json, os, sys

parts_dir = os.path.join(os.path.dirname(__file__), "ar-parts")
output_file = os.path.join(os.path.dirname(__file__), "ar.json")

part_files = sorted([
    f for f in os.listdir(parts_dir) if f.endswith(".json")
])

merged = {}
for fname in part_files:
    path = os.path.join(parts_dir, fname)
    with open(path, "r", encoding="utf-8") as f:
        try:
            data = json.load(f)
        except json.JSONDecodeError as e:
            print(f"ERROR: {fname} is not valid JSON: {e}")
            sys.exit(1)
    merged.update(data)
    print(f"  merged: {fname}")

with open(output_file, "w", encoding="utf-8") as f:
    json.dump(merged, f, ensure_ascii=False, indent=2)

# Validate output
with open(output_file, "r", encoding="utf-8") as f:
    validated = json.load(f)

print(f"\nar.json written successfully ({os.path.getsize(output_file):,} bytes)")
print(f"Top-level keys: {list(validated.keys())}")

# Check direction
direction = validated.get("meta", {}).get("direction", "MISSING")
print(f"direction: {direction}")
if direction != "rtl":
    print("WARNING: direction is not 'rtl'!")

# Check all expected sections present
expected = [
    "meta","nav","hero","executiveSummary","strategicPositioning",
    "aiFundamentals","saudiOpportunity","globalBenchmark","infrastructure",
    "industries","businessModels","priorityMap","chinaPartnerStrategy",
    "roadmap","organization","riskCompliance","financialEvaluation",
    "actionChecklist","footer"
]
missing = [k for k in expected if k not in validated]
if missing:
    print(f"WARNING: Missing sections: {missing}")
else:
    print("All 19 sections present. Validation PASSED.")
