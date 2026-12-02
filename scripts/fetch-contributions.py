#!/usr/bin/env python3
"""Download the last five calendar years of GitHub contributions into data/contributions.json.

Uses the authenticated `gh` CLI, so private contributions are included as counts (date -> number
only: no repository names, commit messages or other detail). Run from the repo root:

    python3 scripts/fetch-contributions.py [login]
"""
import json, subprocess, sys, datetime

login = sys.argv[1] if len(sys.argv) > 1 else "robojiannis"
this_year = datetime.date.today().year
QUERY = """query($login:String!,$from:DateTime!,$to:DateTime!){
  user(login:$login){contributionsCollection(from:$from,to:$to){
    contributionCalendar{weeks{contributionDays{date contributionCount}}}}}}"""

years = {}
for y in range(this_year - 4, this_year + 1):
    out = subprocess.run(
        ["gh", "api", "graphql", "-f", f"query={QUERY}", "-f", f"login={login}",
         "-f", f"from={y}-01-01T00:00:00Z", "-f", f"to={y}-12-31T23:59:59Z"],
        check=True, capture_output=True, text=True).stdout
    weeks = json.loads(out)["data"]["user"]["contributionsCollection"]["contributionCalendar"]["weeks"]
    # only days with activity, only inside the year
    years[str(y)] = {d["date"]: d["contributionCount"] for w in weeks for d in w["contributionDays"]
                     if d["contributionCount"] and d["date"].startswith(str(y))}

with open("data/contributions.json", "w") as f:
    json.dump({"generated": datetime.date.today().isoformat(), "years": years}, f, separators=(",", ":"))
print({y: sum(v.values()) for y, v in years.items()})
