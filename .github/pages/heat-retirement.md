# Heat compatibility retirement

The approved removal changes only eight URLs. The release has 117 public files, down from the 125-file audit-fix release. The public README is preserved byte for byte for this release, so its 125 count describes the prior configuration. Use the same preview and verify-only steps, with `retire-heat-compatibility` for this one removal. It requires the exact prior audit-fix deployment `8831863050`, and checks that only the eight approved paths are omitted while the other 117 outputs and public version remain identical.

`restore-pre-heat-retirement` builds from `d53716346405b89d295da1ab947ce3c04e3c04a4` and verifies all 125 files using that commit's own receipt and artifact checks. Run with the then-current deployment ID and version, first with verify-only checked, then without it if rollback is needed. This restores the eight files without undoing the audit fixes. `restore-audit-baseline` still explicitly means the earlier pre-audit release.
