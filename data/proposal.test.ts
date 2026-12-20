import assert from "node:assert/strict";
import test from "node:test";
import {
  audience,
  bestValuePlanId,
  contentSocialReach,
  formatContentSocialReachHeadline,
  formatEur,
  compareQuantityLabel,
  planLines,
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
      (sum, line) =>
        sum + serviceById(line.serviceId).price * line.quantities[quote.id],
      0,
    );
    assert.equal(quote.list, list);
    assert.equal(quote.term, quote.monthly * TERM_MONTHS);
    assert.equal(quote.saving, quote.list - quote.term);
    assert.equal(
      quote.savingPct,
      Math.round((quote.saving / quote.list) * 100),
    );
  }
});

test("quoted figures match the January 2027 RocketRide workbook", () => {
  assert.deepEqual(
    {
      list: quotes.core.list,
      term: quotes.core.term,
      pct: quotes.core.savingPct,
      perEuro: quotes.core.valuePerEuro,
    },
    { list: 18500, term: 60000, pct: -224, perEuro: 0.31 },
  );
  assert.deepEqual(
    {
      list: quotes.growth.list,
      term: quotes.growth.term,
      pct: quotes.growth.savingPct,
      perEuro: quotes.growth.valuePerEuro,
    },
    { list: 136300, term: 120000, pct: 12, perEuro: 1.14 },
  );
  assert.deepEqual(
    {
      list: quotes.pro.list,
      term: quotes.pro.term,
      pct: quotes.pro.savingPct,
      perEuro: quotes.pro.valuePerEuro,
    },
    { list: 199200, term: 180000, pct: 10, perEuro: 1.11 },
  );
  assert.deepEqual(
    {
      list: quotes.elite.list,
      term: quotes.elite.term,
      pct: quotes.elite.savingPct,
      perEuro: quotes.elite.valuePerEuro,
    },
    { list: 332100, term: 264000, pct: 21, perEuro: 1.26 },
  );
  assert.equal(bestValuePlanId, "elite");
});

test("Elite quantities match the agreed Plan 4 scope", () => {
  const byId = Object.fromEntries(
    planLines.map((line) => [line.id, line.quantities.elite]),
  );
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
      mcp: byId.mcp,
      rocketride40: byId["rocketride-40"],
      agentSwarms: byId["agent-swarms"],
      workshops: byId.workshops,
      talks: byId.talks,
      hackathons: byId.hackathons,
      articleAd: byId["article-ad"],
      brand: byId.brand,
      collab: byId.collab,
      exclusivity: byId.exclusivity,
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
      banner: 12,
      mcp: 3,
      rocketride40: 2,
      agentSwarms: 3,
      workshops: 4,
      talks: 5,
      hackathons: 5,
      articleAd: 12,
      brand: 5,
      collab: 3,
      exclusivity: 12,
    },
  );
});

test("Growth quantities match the agreed Plan 2 scope", () => {
  const byId = Object.fromEntries(
    planLines.map((line) => [line.id, line.quantities.growth]),
  );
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
      mcp: byId.mcp,
      rocketride40: byId["rocketride-40"],
      agentSwarms: byId["agent-swarms"],
      workshops: byId.workshops,
      exclusivity: byId.exclusivity,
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
      mcp: 1,
      rocketride40: 1,
      agentSwarms: 1,
      workshops: 2,
      exclusivity: 12,
    },
  );
});

test("Core quantities match the foundation plan", () => {
  const byId = Object.fromEntries(
    planLines.map((line) => [line.id, line.quantities.core]),
  );
  assert.deepEqual(
    {
      articles: byId.articles,
      demos: byId.demos,
      sessions: byId.sessions,
      reports: byId.reports,
    },
    { articles: 4, demos: 3, sessions: 2, reports: 1 },
  );
});

test("scope comparison csv matches the plan table", () => {
  assert.equal(compareQuantityLabel("articles", 4), "4");
  assert.equal(compareQuantityLabel("banner", 1), "1 mo");
  assert.equal(compareQuantityLabel("linkedin", 0), "Not included");

  const csv = scopeComparisonCsv().replace(/^\uFEFF/, "");
  const lines = csv.split("\r\n");
  const articles = lines.find((line) =>
    line.startsWith("Sponsored articles / tutorials,"),
  );
  const linkedin = lines.find((line) => line.startsWith("LinkedIn posts,"));
  const banner = lines.find((line) => line.startsWith("Partner banner"));
  const monthly = lines.find((line) => line.startsWith("Price per month,"));

  assert.equal(
    articles,
    "Sponsored articles / tutorials,Medium + X.com,4,8,12,16",
  );
  assert.equal(
    linkedin,
    'LinkedIn posts,"31,000+ followers",Not included,8,12,16',
  );
  assert.equal(
    banner,
    "Partner banner on Kristiyan's official website,per month,Not included,1 mo,3 mo,12 mo",
  );
  assert.ok(monthly?.includes(formatEur(quotes.core.monthly)));
  assert.ok(monthly?.includes(formatEur(quotes.growth.monthly)));
  assert.ok(!lines.some((line) => line.startsWith("Price for 5 months,")));
  assert.match(csv, /Plan 2 Growth \(.*recommended\)/);
});

test("audience totals exclude shared, unpublished and Vilnius attendee figures", () => {
  assert.equal(audience.pastInPerson, 37100);
  assert.equal(audience.pastOnline, 50000);
  assert.equal(audience.pastCombined, 87100);
  assert.equal(audience.upcomingInPerson, 1000);
  assert.equal(audience.upcomingOnline, 0);
  assert.equal(audience.allCombined, 88100);
  assert.equal(audience.pastEvents, 17);
  assert.equal(audience.upcomingEvents, 2);
  assert.equal(audience.events2026, 14);
  assert.equal(speakingEvents.length, 19);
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

test("publishing calendar covers every scheduled row in the term", () => {
  assert.equal(publishingItems.length, 32);
  assert.ok(
    publishingItems.every(
      (item) => item.date >= "2027-01-01" && item.date <= "2027-06-30",
    ),
  );
});
