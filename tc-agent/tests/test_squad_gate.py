"""Squad kapısı regresyon testleri (API'siz). Çalıştır: python tc-agent/tests/test_squad_gate.py"""
import os, sys, tempfile, unittest
from unittest import mock
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
os.chdir(tempfile.mkdtemp())          # agent.log / pending_posts.json gerçek klasöre yazılmasın
os.environ.setdefault("ANTHROPIC_API_KEY", "test")
import agent as A
import squad_rules as SQ

MD = '''---
title: "Yapay Zeka ile Ücretsiz Reklam Nasıl Hazırlanır?"
slug: "deneme-yazi"
description: "Yapay zeka reklam hazırlığını ücretsiz yapar, yayını yapmaz. Araçlar, test ve ölçüm adımları bu yazıda."
date: "2026-12-01"
faq:
  - question: "Ücretsiz mi?"
    answer: "Hazırlık ücretsizdir. Reklamların %73'ü ilk haftada başarısız olur."
  - question: "Garanti var mı?"
    answer: "Bu yöntem kesin sonuç garantisi verir."
---
Sıfır bütçeyle reklam yayınlanmaz; yapay zeka yalnızca hazırlığı ücretsiz yapar.

## Maliyet

Araç seçin (örn. bir metin asistanı). İşletmelerin %80'i bu yöntemle maliyetini yarıya indirdi. Sonra test edin.

- **Veri:** Araştırmalar dönüşümün 4 kat arttığını gösteriyor.
- [Rehber](/olmayan-sayfa) ve [iletişim](/iletisim)

## Boşalacak Bölüm

Bu yöntem her işletmede kesin sonuç garantisi verir.

## Kod

```
# yorum satırı
İşletmelerin %80'i bu yöntemle maliyetini yarıya indirdi.
```
'''

def iss(code, quote="", violation=True, severity="blocker", detail="x"):
    return dict(code=code, severity=severity, violation=violation, quote=quote, where="", detail=detail, fix="")

def gate(*issues):
    return {"issues": list(issues), "citable_count": 3, "information_gain": "x", "ymyl": False}

Q80 = "İşletmelerin %80'i bu yöntemle maliyetini yarıya indirdi."

LONG = MD + "\n## Ek\n\n" + "Reklam metnini yazdıktan sonra açılış sayfasını kontrol edin. " * 60 + "\n"

class Normalize(unittest.TestCase):
    def test_not_a_problem_is_dropped(self):
        self.assertEqual(SQ.normalize_issues([iss("G2", violation=False, severity="fix")], MD), [])
    def test_quality_never_blocks(self):
        for c in ("B1", "B2", "V1", "F1", "A1"):
            self.assertEqual(SQ.normalize_issues([iss(c)], MD)[0]["severity"], "fix")
    def test_evidence_with_quote_blocks_even_if_marked_fix(self):
        self.assertEqual(SQ.normalize_issues([iss("E1", Q80, severity="fix")], MD)[0]["severity"], "blocker")
    def test_evidence_without_place_is_a_note(self):
        for q in ("", "Yazıda hiç geçmeyen bambaşka bir cümle burada."):
            self.assertEqual(SQ.normalize_issues([iss("G1", q)], MD)[0]["severity"], "advisory")

class Cut(unittest.TestCase):
    def setUp(self):
        self.items = [iss("E1", Q80), iss("E1", "Araştırmalar dönüşümün 4 kat arttığını gösteriyor."),
                      iss("G2", "Bu yöntem her işletmede kesin sonuç garantisi verir."),
                      iss("G2", "Bu yöntem kesin sonuç garantisi verir."),
                      iss("E1", "Reklamların %73'ü ilk haftada başarısız olur.")]
    def test_cut(self):
        body = SQ.FENCE_RE.sub("", MD)
        md, cut, left = SQ.cut_claims(body, self.items)
        self.assertEqual(left, [])
        for gone in ("%80", "%73", "4 kat", "garantisi", "Boşalacak", "**Veri:**", "Garanti var mı"):
            self.assertNotIn(gone, md)
        for kept in ("(örn. bir metin asistanı)", "Sonra test edin.", "Hazırlık ücretsizdir.", "## Maliyet"):
            self.assertIn(kept, md)
        A._validate_frontmatter(md, "TR")
    def test_title_is_reported_not_cut(self):
        _, cut, left = SQ.cut_claims(MD, [iss("G2", "Yapay Zeka ile Ücretsiz Reklam Nasıl Hazırlanır?")])
        self.assertEqual((cut, len(left)), ([], 1))

    def test_intro_answer_is_never_cut(self):
        md, cut, left = SQ.cut_claims(MD, [iss("E1", "Sıfır bütçeyle reklam yayınlanmaz; yapay zeka yalnızca hazırlığı ücretsiz yapar.")])
        self.assertEqual((cut, len(left)), ([], 1)); self.assertIn("Sıfır bütçeyle", md)

class Repair(unittest.TestCase):
    def test_links_and_h1(self):
        md = SQ.auto_repair(MD.replace("## Maliyet", "# Maliyet"), "tr", ["baska"])
        self.assertNotIn("olmayan-sayfa", md); self.assertIn("](/iletisim)", md)
        self.assertIn("\n## Maliyet", md); self.assertIn("\n# yorum satırı", md)
        self.assertFalse([i for i in SQ.deterministic_checks(md, "tr", ["baska"]) if i["code"] in ("A-H1", "V-LINK")])
    def test_no_slug_list_keeps_links(self):
        self.assertIn("olmayan-sayfa", SQ.auto_repair(MD, "tr", []))

class Review(unittest.TestCase):
    def run_review(self, gates, fixed=None, **kw):
        with mock.patch.object(A, "_claude_json", side_effect=gates) as g, \
             mock.patch.object(A, "_squad_fix", side_effect=fixed or (lambda md, *a: md)) as f:
            md, r = A.squad_review(MD, "tr", "q", [], "", ["olmayan-sayfa"], "", "deneme-yazi", **kw)
        return md, r, g.call_count, f.call_count
    def test_notes_publish_after_one_round(self):
        _, r, g, f = self.run_review([gate(iss("B1")), gate(iss("V1"), iss("F1"))])
        self.assertEqual((r["verdict"], f), ("READY", 1))
    def test_blocker_holds(self):
        _, r, _, f = self.run_review([gate(iss("E1", Q80))] * 3)
        self.assertEqual((r["verdict"], f), ("HOLD", 2))
    def test_gate_failure_holds(self):
        self.assertEqual(self.run_review([None])[1]["verdict"], "HOLD")
    def test_worse_round_is_discarded(self):
        md, r, _, _ = self.run_review([gate(iss("B1")), gate(iss("E1", Q80)), gate(iss("E1", Q80))],
                                      fixed=lambda m, *a: m + "\nkötü ek\n")
        self.assertEqual(r["verdict"], "READY"); self.assertNotIn("kötü ek", md)
    def test_audit_only_never_rewrites(self):
        md, r, g, f = self.run_review([gate(iss("E1", Q80))], fix=False)
        self.assertEqual((md, g, f), (MD, 1, 0))

def rep_(*items, ran=True):
    return {"v": 2, "verdict": "HOLD", "gate_ran": ran, "rounds": 0, "open_items": list(items), "advisory": []}

class Settle(unittest.TestCase):
    def settle(self, md, *items, ran=True, fixed=None):
        post, reps = {"tr": {"slug": "x", "content": md}}, {"tr": rep_(*items, ran=ran), "verdict": "HOLD"}
        with mock.patch.object(A, "_squad_fix", side_effect=fixed or (lambda m, *a: m)):
            return post["tr"], reps, A.settle_post(post, reps, {})
    def test_blockers_and_markers_are_cut_and_published(self):
        md = LONG.replace("Sonra test edin.", "Pazar büyüyor [DATA NEEDED: kaynak]. Müşterilerimizde test ettik ve oldu. Deneyimlerimize göre işe yarar. Sonra test edin.")
        p, r, cut = self.settle(md, iss("E1", Q80), dict(code="E-PENDING", severity="blocker", detail="1"))
        self.assertEqual(r["verdict"], "READY"); self.assertEqual(len(cut), 4)
        for gone in ("DATA NEEDED", "Müşterilerimizde", "Deneyimlerimize"): self.assertNotIn(gone, p["content"])
    def test_unfixable_title_holds_fixed_title_publishes(self):
        t = "Yapay Zeka ile Ücretsiz Reklam Nasıl Hazırlanır?"
        self.assertEqual(self.settle(LONG, iss("G2", t))[1]["verdict"], "HOLD")
        self.assertEqual(self.settle(LONG, iss("G2", t), fixed=lambda m, *a: m.replace(t, "Reklam Hazırlığı Rehberi: Adımlar ve Araçlar"))[1]["verdict"], "READY")
    def test_unaudited_post_is_never_published(self):
        self.assertEqual(self.settle(LONG, ran=False)[1]["verdict"], "HOLD")

class Cta(unittest.TestCase):
    def test_missing_cta_is_added_once(self):
        md = LONG.replace(" ve [iletişim](/iletisim)", "")
        for lang, url in (("tr", "](/iletisim)"), ("en", "](/en/contact)")):
            out = SQ.ensure_cta(md, lang)
            self.assertEqual(out.count(url), 1); self.assertEqual(SQ.ensure_cta(out, lang), out)
    def test_existing_cta_is_kept(self):
        for link in ("/iletisim", "/iletisim?konu=on-analiz", "https://tonguckaracay.com/iletisim"):
            md = LONG.replace("(/iletisim)", f"({link})"); self.assertEqual(SQ.ensure_cta(md, "tr"), md)
    def test_link_in_code_block_does_not_count(self):
        md = LONG.replace(" ve [iletişim](/iletisim)", "").replace("# yorum satırı", "[x](/iletisim)")
        self.assertNotEqual(SQ.ensure_cta(md, "tr"), md)
    def test_settle_adds_it_before_publish(self):
        post = {"tr": {"slug": "x", "content": LONG.replace(" ve [iletişim](/iletisim)", "")}}
        reps = {"tr": rep_(), "verdict": "HOLD"}
        A.settle_post(post, reps, {})
        self.assertEqual(reps["verdict"], "READY"); self.assertTrue(post["tr"]["content"].endswith(SQ.CTA_TEXT["tr"] + "\n"))

class Resume(unittest.TestCase):
    def test_interrupted_job_runs_once_more(self):
        import asyncio
        bot = mock.Mock(); bot.send_message = mock.AsyncMock(); app = mock.Mock(bot=bot)
        seen = []
        async def dies(u, topic): seen.append(topic); raise asyncio.CancelledError()
        async def go():
            with mock.patch.object(A, "_run_post", dies):
                for _ in range(3):
                    try: await A._resume_job(app)
                    except asyncio.CancelledError: pass
        A._job_save(1, "konu", 1); asyncio.run(go())
        self.assertEqual(seen, ["konu"]); self.assertFalse(os.path.exists(A._JOB_FILE))
        self.assertEqual(bot.send_message.await_count, 2)
        async def ok(u, topic): pass
        with mock.patch.object(A, "_run_post", ok):
            asyncio.run(A._run(A._ChatUpdate(bot, 1), "konu"))
        self.assertFalse(os.path.exists(A._JOB_FILE))

class UpdatedDate(unittest.TestCase):
    NEW = MD.replace("Sonra test edin.", "Sonra küçük bütçeyle test edin.")
    DATED = MD.replace('date: "2026-12-01"', 'date: "2026-12-01"\nupdatedDate: "2026-12-10"')
    def value(self, md): return SQ.fm_value(SQ.split_post(md)[0], "updatedDate")
    def test_changed_text_gets_today_and_keeps_date(self):
        for live in (MD, self.DATED, ""):
            out = A.stamp_updated(self.NEW, live, "2026-12-29")
            self.assertEqual(self.value(out), "2026-12-29"); self.assertEqual(out.count("updatedDate:"), 1)
            self.assertIn('\ndate: "2026-12-01"\n', out); A._validate_frontmatter(out, "TR")
            self.assertEqual(SQ.split_post(out)[1], SQ.split_post(self.NEW)[1])
    def test_old_value_is_replaced_not_duplicated(self):
        new = self.DATED.replace("Sonra test edin.", "Sonra ölçün.")
        out = A.stamp_updated(new, self.DATED, "2026-12-29")
        self.assertEqual((self.value(out), out.count("updatedDate:")), ("2026-12-29", 1))
    def test_faq_change_counts_as_text(self):
        out = A.stamp_updated(MD.replace("Hazırlık ücretsizdir.", "Hazırlık bedavadır."), MD, "2026-12-29")
        self.assertEqual(self.value(out), "2026-12-29")
    def test_unchanged_text_keeps_live_value(self):
        self.assertEqual(self.value(A.stamp_updated(MD, self.DATED, "2026-12-29")), "2026-12-10")
        self.assertEqual(A.stamp_updated(MD.replace("## Maliyet\n", "## Maliyet\n\n"), MD, "2026-12-29").count("updatedDate"), 0)
        img = MD.replace('date: "2026-12-01"', 'date: "2026-12-01"\nimage: "https://x/y"')
        self.assertEqual(self.value(A.stamp_updated(img, MD, "2026-12-29")), "")
    def test_same_day_fix_is_not_an_update(self):
        new = self.NEW.replace('"2026-12-01"', '"2026-12-29T10:00:00Z"')
        self.assertEqual(self.value(A.stamp_updated(new, MD, "2026-12-29")), "")
    def test_publish_stamps_updates_only(self):
        for kind, n in (("update", 1), ("new", 0)):
            post = {l: {"slug": "x", "file": f"{l}.md", "content": self.NEW} for l in ("tr", "en")}
            with mock.patch.object(A, "gh_read", return_value=MD), mock.patch.object(A, "gh_update_slug_mappings"), \
                 mock.patch.object(A, "gh_push", return_value=True) as push:
                self.assertEqual(A.publish_post(post, kind, "revize"), (True, True))
            self.assertEqual([c.args[1].count("updatedDate:") for c in push.call_args_list], [n, n])

class Misc(unittest.TestCase):
    def test_truncated_answer_is_rejected(self):
        with self.assertRaises(ValueError):
            A._parse_block("===FIX_START===\nyarım", "===FIX_START===", "===FIX_END===", "TR")
    def test_report_is_markdown_safe(self):
        rep = {"v": 2, "verdict": "HOLD", "gate_ran": True, "rounds": 0, "citable_count": 1, "information_gain": "a_b",
               "open_items": [iss("E1", "x*y", detail="`k_")], "advisory": [iss("B1", detail="[a")]}
        t = A.squad_report_text({"tr": rep, "verdict": "HOLD"})
        self.assertEqual((t.count("*"), t.count("_"), t.count("`"), t.count("[")), (2, 0, 0, 0))

if __name__ == "__main__":
    unittest.main()
