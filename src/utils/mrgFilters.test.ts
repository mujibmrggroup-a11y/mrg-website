import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countProjectsByScope,
  createEnquiryReference,
  filterProjects,
  filterServices,
  validateEnquiryForm,
} from './mrgFilters';
import {
  ALL_SUPPLIERS,
  COMPANY_INFO,
  COMPANY_STATS,
  CORE_PILLARS,
  DEVELOPER_PROJECTS,
  FEATURED_PROJECTS,
  MAIN_SUPPLIERS,
  ORGANIZATION_GROUPS,
  OTHER_SUPPLIERS,
  PROJECT_REGISTER,
  SERVICES,
} from '../data/mrgData';
import { ALL_ROUTES, parsePathname } from '../routes';

test('filterServices returns all services for "all" category', () => {
  const result = filterServices(SERVICES, 'all');
  assert.equal(result.length, SERVICES.length);
  assert.equal(result.length, 10);
});

test('filterServices returns only matching category items', () => {
  const waterproofing = filterServices(SERVICES, 'waterproofing');
  assert.ok(waterproofing.length > 0);
  assert.ok(waterproofing.every((item) => item.category === 'waterproofing'));
  assert.equal(filterServices(SERVICES, 'roofing').length, 3);
  assert.equal(filterServices(SERVICES, 'coatings').length, 3);
});

test('filterProjects filters by scope and case-insensitive search query', () => {
  const dewaSprs = filterProjects(PROJECT_REGISTER, 'SPRS', 'dewa');
  assert.ok(dewaSprs.length >= 1);
  assert.ok(dewaSprs.some((p) => p.client.toUpperCase().includes('DEWA') && p.name.includes('Sheikh Zayed')));

  const fitnessFirst = filterProjects(PROJECT_REGISTER, 'Wet Area', 'fitness first');
  assert.ok(fitnessFirst.length >= 3);

  const empty = filterProjects(PROJECT_REGISTER, 'GRP Lining', 'nonexistent-xyz');
  assert.equal(empty.length, 0);
});

test('countProjectsByScope sums accurately to total register length', () => {
  const counts = countProjectsByScope(PROJECT_REGISTER);
  assert.equal(counts.All, PROJECT_REGISTER.length);
  const groupSum = Object.entries(counts)
    .filter(([key]) => key !== 'All')
    .reduce((acc, [, count]) => acc + count, 0);
  assert.equal(groupSum, PROJECT_REGISTER.length);
});

test('validateEnquiryForm catches missing/invalid inputs and accepts valid data', () => {
  const invalid = validateEnquiryForm({
    name: '',
    company: '',
    email: 'not-an-email',
    phone: '12',
    service: '',
    sector: 'Commercial',
    message: 'Hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm({
    name: 'Tariq Al Mansoori',
    company: 'Gulf Build Contracting',
    email: 'tariq@gulfbuild.ae',
    phone: '+971 50 123 4567',
    service: 'Roof Waterproofing & GRS',
    sector: 'Commercial',
    message: 'Requesting BOQ quotation for 4,200 m2 GRS roof insulation in Al Quoz.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('createEnquiryReference produces deterministic structured reference code', () => {
  const ref = createEnquiryReference(new Date('2026-04-15T10:00:00Z'), 7);
  assert.equal(ref, 'MRG-20260415-007');
});

test('Phase 2 company facts remove unverified counts', () => {
  const statsText = COMPANY_STATS.map((s) => `${s.value} ${s.label}`).join(' | ');
  const pillarsText = CORE_PILLARS.map((p) => `${p.title} ${p.description}`).join(' | ');
  const combined = `${statsText} | ${pillarsText}`;
  assert.equal(/4,500\+|1,025\+|16\+|63 active/i.test(combined), false);
  assert.ok(COMPANY_STATS.some((s) => s.value === '2008'));
  assert.ok(COMPANY_STATS.some((s) => s.value === `${PROJECT_REGISTER.length}+`));
});

test('Permission gating matches assets-register.csv and compliance rules', () => {
  assert.equal(MAIN_SUPPLIERS.length, 16);
  assert.equal(OTHER_SUPPLIERS.length, 6);
  assert.equal(ALL_SUPPLIERS.length, 22);
  assert.equal(DEVELOPER_PROJECTS.length, 18);

  const banned = /\b(basf|pidilite|falcon|styro)\b/i;
  const uncertifiedClaims = /\b(partner|approved applicator)\b/i;
  for (const s of ALL_SUPPLIERS) {
    assert.equal(banned.test(s.displayName), false, `Banned supplier found: ${s.displayName}`);
    assert.equal(banned.test(s.legalName), false, `Banned supplier legal name found: ${s.legalName}`);
    assert.equal(uncertifiedClaims.test(`${s.displayName} ${s.materials}`), false, `Uncertified claim found: ${s.id}`);
    if (s.approvedToPublish) {
      assert.ok(s.logo?.startsWith('/mrg/suppliers/'), `Published supplier must have local logo: ${s.id}`);
    }
  }

  for (const group of ORGANIZATION_GROUPS) {
    for (const org of group.items) {
      if (org.approvedToPublish) {
        assert.ok(org.logo?.startsWith('/mrg/clients/'), `Published org must have local logo: ${org.id}`);
      }
      assert.equal(/private sector client|government.*client/i.test(org.alt), false);
    }
  }

  assert.equal(FEATURED_PROJECTS.length, 10);
  const visibleProjectPhotos = FEATURED_PROJECTS.filter((p) => p.approvedToPublish).map((p) => p.id);
  assert.deepEqual(visibleProjectPhotos, ['dewa-szr', 'amity-school-dubai']);
});

test('Confirmed company details replace legacy name and unit', () => {
  assert.equal(COMPANY_INFO.legalName, 'M R G Insulation Works L.L.C');
  assert.equal(COMPANY_INFO.brandName, 'MRG Waterproofing & Flooring');
  assert.equal(COMPANY_INFO.addressLine1, 'Warehouse 10');
  const serialized = JSON.stringify(COMPANY_INFO);
  assert.equal(/Mohd Rashid Ghalban|Unit 16/i.test(serialized), false);
});

test('All 17 static routes are defined and parse cleanly', () => {
  assert.equal(ALL_ROUTES.length, 17);
  assert.deepEqual(parsePathname('/'), { route: 'home' });
  assert.deepEqual(parsePathname('/systems/'), { route: 'systems' });
  assert.deepEqual(parsePathname('/suppliers/'), { route: 'suppliers' });
  assert.deepEqual(parsePathname('/projects/'), { route: 'projects' });
  assert.deepEqual(parsePathname('/about/'), { route: 'about' });
  assert.deepEqual(parsePathname('/organizations/'), { route: 'organizations' });
  assert.deepEqual(parsePathname('/contact/'), { route: 'contact' });
  assert.deepEqual(parsePathname('/services/roof-waterproofing-grs/'), {
    route: 'service',
    serviceId: 'roof-waterproofing-grs',
  });
});
