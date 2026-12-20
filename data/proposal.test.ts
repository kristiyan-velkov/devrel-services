import assert from "node:assert/strict";
import test from "node:test";
import {
  audience,
  bestValuePlanId,
  contentSocialReach,
  formatContentSocialReachHeadline,
  formatEur,
  compareQuantityLabel,
  identity,
  planLines,
  plans,
  publishingItems,
  quotes,
  scopeComparisonCsv,
  serviceById,
  speakingEvents,
  totalContentSocialReach,
  TERM_MONTHS,
} from "./proposal.ts";

test("plan quotes follow the workbook formulas", () => {
  for (const quote of Object.values(quotes)) {
    const list = planLines.reduce(
      (sum, line) => sum + serviceById(line.serviceId).price * line.quantities[quote.id],
      0,
    );
    assert.equal(quote.list, list);
    assert.equal(quote.term, quote.monthly * TERM_MONTHS);
    assert.equal(quote.saving, quote.list - quote.term);
    assert.equal(quote.savingPct, Math.round((quote.saving / quote.list) * 100));
  }
});

test("quoted figures match the RocketRide Jan–Jun 2027 pricing", () => {
  assert.equal(TERM_MONTHS, 6);
  assert.deepEqual(
    plans.map((plan) => plan.monthly),
    [5000, 9500, 15000, 22000],
  );
  assert.deepEqual(
    {
      list: quotes.core.list,
      term: quotes.core.term,
      pct: quotes.core.savingPct,
      perEuro: quotes.core.valuePerEuro,
    },
    { list: 18500, term: 30000, pct: -62, perEuro: 0.62 },
  );
  assert.deepEqual(
    {
      list: quotes.growth.list,
      term: quotes.growth.term,
      pct: quotes.growth.savingPct,
      perEuro: quotes.growth.valuePerEuro,
    },
    { list: 76800, term: 57000, pct: 26, perEuro: 1.35 },
  );
  assert.deepEqual(
    {
      list: quotes.pro.list,
      term: quotes.pro.term,
      pct: quotes.pro.savingPct,
      perEuro: quotes.pro.valuePerEuro,
    },
    { list: 127700, term: 90000, pct: 30, perEuro: 1.42 },
  );
  assert.deepEqual(
    {
      list: quotes.elite.list,
      term: quotes.elite.term,
      pct: quotes.elite.savingPct,
      perEuro: quotes.elite.valuePerEuro,
    },
    { list: 229100, term: 132000, pct: 42, perEuro: 1.74 },
  );
  assert.equal(bestValuePlanId, "elite");
  assert.equal(plans.find((plan) => plan.recommended)?.id, "growth");
});

test("Elite quantities match the Plan 4 RocketRide scope", () => {
  const byId = Object.fromEntries(planLines.map((line) => [line.id, line.quantities.elite]));
  assert.deepEqual(
    {
      articles: byId.articles,
      demos: byId.demos,
      sessions: byId.sessions,
      reports: byId.reports,
      linkedin: byId.linkedin,
      few: byId.few,
      youtube: byId.youtube,
      recipes: byId.recipes,
      banner: byId.banner,
      workshops: byId.workshops,
      mcp: byId.mcp,
      rr40: byId.rr40,
      swarms: byId.swarms,
      confActivation: byId["conf-activation"],
      talks: byId.talks,
      hackathons: byId.hackathons,
      articleAd: byId["article-ad"],
      brand: byId.brand,
      collab: byId.collab,
    },
    {
      articles: 16,
      demos: 8,
      sessions: 7,
      reports: 7,
      linkedin: 16,
      few: 16,
      youtube: 10,
      recipes: 6,
      banner: 6,
      workshops: 3,
      mcp: 1,
      rr40: 1,
      swarms: 1,
      confActivation: 1,
      talks: 5,
      hackathons: 5,
      articleAd: 6,
      brand: 5,
      collab: 3,
    },
  );
});

test("Growth quantities move workshops into Plan 2 and include RocketRide roadmap lines", () => {
  const byId = Object.fromEntries(planLines.map((line) => [line.id, line.quantities.growth]));
  assert.deepEqual(
    {
      articles: byId.articles,
      demos: byId.demos,
      sessions: byId.sessions,
      reports: byId.reports,
      linkedin: byId.linkedin,
      few: byId.few,
      youtube: byId.youtube,
      recipes: byId.recipes,
      banner: byId.banner,
      workshops: byId.workshops,
      mcp: byId.mcp,
      rr40: byId.rr40,
      swarms: byId.swarms,
      confActivation: byId["conf-activation"],
      talks: byId.talks,
    },
    {
      articles: 8,
      demos: 5,
      sessions: 3,
      reports: 3,
      linkedin: 8,
      few: 8,
      youtube: 3,
      recipes: 3,
      banner: 1,
      workshops: 2,
      mcp: 1,
      rr40: 1,
      swarms: 1,
      confActivation: 1,
      talks: 0,
    },
  );
});

test("Core quantities match the entry baseline", () => {
  const byId = Object.fromEntries(planLines.map((line) => [line.id, line.quantities.core]));
  assert.deepEqual(
    {
      articles: byId.articles,
      demos: byId.demos,
      sessions: byId.sessions,
      reports: byId.reports,
      workshops: byId.workshops,
    },
    { articles: 4, demos: 3, sessions: 2, reports: 1, workshops: 0 },
  );
});

test("scope comparison csv matches the plan table", () => {
  assert.equal(compareQuantityLabel("articles", 4), "4");
  assert.equal(compareQuantityLabel("conf-activation", 1), "Yes");
  assert.equal(compareQuantityLabel("mcp", 1), "Yes");
  assert.equal(compareQuantityLabel("banner", 1), "1 mo");
  assert.equal(compareQuantityLabel("linkedin", 0), "Not included");
  assert.equal(compareQuantityLabel("workshops", 2), "2");

  const csv = scopeComparisonCsv().replace(/^\uFEFF/, "");
  const lines = csv.split("\r\n");
  const articles = lines.find((line) => line.startsWith("Sponsored articles / tutorials,"));
  const linkedin = lines.find((line) => line.startsWith("LinkedIn posts,"));
  const banner = lines.find((line) => line.startsWith("RocketRide banner"));
  const workshops = lines.find((line) => line.startsWith("Hands-on workshops,"));
  const monthly = lines.find((line) => line.startsWith("Price per month,"));

  assert.equal(
    articles,
    "Sponsored articles / tutorials,Proposed,Medium (proposed) + promotion on X.com and Medium,4,8,12,16",
  );
  assert.equal(linkedin, 'LinkedIn posts,,"31,000+ followers",Not included,8,12,16');
  assert.equal(
    banner,
    "RocketRide banner on Kristiyan's official website,,per month,Not included,1 mo,3 mo,6 mo",
  );
  assert.equal(
    workshops,
    "Hands-on workshops,,RocketRide’s #1 pain point from the Dec 14 call with Joe,Not included,2,2,3",
  );
  assert.ok(monthly?.includes(formatEur(quotes.core.monthly)));
  assert.ok(monthly?.includes(formatEur(quotes.growth.monthly)));
  assert.ok(monthly?.includes("€9,500"));
  assert.ok(monthly?.includes("€22,000"));
  assert.ok(!lines.some((line) => line.startsWith("Price for 5 months,")));
  assert.match(csv, /Plan 2 Growth \(.*recommended\)/);
  assert.match(csv, /BulgariTech × RocketRide/);
  assert.equal(identity.counterparty, "RocketRide");
  assert.equal(identity.termLabel, "Jan – Jun 2027");
});

test("audience totals exclude shared, unpublished and Vilnius attendee figures", () => {
  assert.equal(audience.pastInPerson, 35600);
  assert.equal(audience.pastOnline, 40000);
  assert.equal(audience.pastCombined, 75600);
  assert.equal(audience.upcomingInPerson, 6800);
  assert.equal(audience.upcomingOnline, 20000);
  assert.equal(audience.allCombined, 102400);
  assert.equal(audience.pastEvents, 15);
  assert.equal(audience.upcomingEvents, 7);
  assert.equal(audience.events2026, 17);
  assert.equal(speakingEvents.length, 22);
});

test("content and social reach headline sums newsletter and social followers", () => {
  const expected =
    contentSocialReach.newsletterAnnual +
    contentSocialReach.linkedInFollowers +
    contentSocialReach.mediumFollowers +
    contentSocialReach.frontendWorldFollowers;
  assert.equal(totalContentSocialReach(), expected);
  assert.equal(formatContentSocialReachHeadline(), "300,000+");
});

test("publishing calendar covers every scheduled row in the term window", () => {
  assert.equal(publishingItems.length, 42);
  assert.ok(publishingItems.every((item) => item.date >= "2026-11-01" && item.date <= "2027-03-31"));
});
