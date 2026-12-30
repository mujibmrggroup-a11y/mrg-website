import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countProjectsByScope,
  createEnquiryReference,
  filterProjects,
  filterServices,
  validateEnquiryForm,
} from './mrgFilters';
import { PROJECT_REGISTER, SERVICES } from '../data/mrgData';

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
