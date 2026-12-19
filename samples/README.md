# Sample output

Real output from running the two command-line tools on evidence I made up for this purpose. Nothing here comes from a real case, a real mailbox or a real person, and no hash in these files belongs to a real exhibit.

## custody-log

- `custody-log-case.jsonl` - the log itself: two made-up exhibits added, one handover, every entry chained to the one before it.
- `custody-log-report.md` and `custody-log-report.pdf` - the report the tool writes from that log (`report --out` and `report --pdf`), including the head hash and the per-exhibit history.

Reproduce it:

```bash
python -m custody_log --log case.jsonl init
python -m custody_log --log case.jsonl add laptop-image.E01 --actor "A" --reason "Seized at scene"
python -m custody_log --log case.jsonl handover EV-001 --from "A" --to "Lab analyst" --reason "Analysis" --file laptop-image.E01
python -m custody_log --log case.jsonl verify --check-files .
python -m custody_log --log case.jsonl report --out report.md
```

## mail-evidence-checker

- `suspicious-invoice.eml` - a made-up phishing mail (example domains and documentation IP addresses only).
- `mail-evidence-report.md` - the report the tool writes from it: headers, the authentication results as written in the headers, every link with what is wrong with it, the attachment hash, and 12 indicators.

```bash
python -m mail_evidence suspicious-invoice.eml --out report.md
```

Both tools are Python 3.10+ and standard library only. Their limits are in their own READMEs, and they apply to these reports too: an indicator is a reason to look closer, and a chain that verifies shows the log has not been edited, not who the people named in it are.
