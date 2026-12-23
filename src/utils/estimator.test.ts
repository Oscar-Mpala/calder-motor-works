import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppBookingUrl,
  calculateEstimate,
  formatDuration,
  generateBookingRef,
  toggleServiceSelection,
  validateBookingForm,
} from './estimator';

test('calculateEstimate computes exact USD ranges and hours per vehicle class', () => {
  const compact = calculateEstimate('compact', ['minor-service', 'brakes'], 'aftermarket');
  assert.equal(compact.totalMin, 140);
  assert.equal(compact.totalMax, 195);
  assert.equal(compact.totalHours, 3);
  assert.equal(compact.hoursLabel, '3 hrs');
  assert.equal(compact.turnaroundBadge, 'Same-day turnaround');

  const bakkie = calculateEstimate('bakkie', ['major-service', 'suspension'], 'aftermarket');
  assert.equal(bakkie.totalMin, 245 + 260);
  assert.equal(bakkie.totalMax, 320 + 380);
  assert.equal(bakkie.totalHours, 8.5);
  assert.equal(bakkie.turnaroundBadge, 'Full-day drop-off');
});

test('calculateEstimate scales parts-bearing jobs for OEM while keeping diagnostics flat', () => {
  const oemEstimate = calculateEstimate('compact', ['minor-service', 'diagnostics'], 'oem');
  assert.equal(oemEstimate.partsQuality, 'oem');
  // Minor Service compact ($65-$85) * 1.25 rounded to nearest $5 => $80-$105
  // Diagnostics compact ($25-$35) stays flat => $25-$35
  assert.equal(oemEstimate.totalMin, 80 + 25);
  assert.equal(oemEstimate.totalMax, 105 + 35);
});

test('toggleServiceSelection enforces smart Minor <-> Major conflict rule', () => {
  const toMajor = toggleServiceSelection(['minor-service', 'brakes'], 'major-service');
  assert.deepEqual(toMajor.nextIds, ['brakes', 'major-service']);
  assert.match(toMajor.conflictNotice ?? '', /already includes/i);

  const toMinor = toggleServiceSelection(['major-service'], 'minor-service');
  assert.deepEqual(toMinor.nextIds, ['minor-service']);
  assert.ok(toMinor.conflictNotice);

  const removed = toggleServiceSelection(['minor-service', 'brakes'], 'brakes');
  assert.deepEqual(removed.nextIds, ['minor-service']);
  assert.equal(removed.conflictNotice, null);
});

test('formatDuration handles sub-hour diagnostics and pluralization', () => {
  assert.equal(formatDuration(0.5), '30 mins');
  assert.equal(formatDuration(1), '1 hr');
  assert.equal(formatDuration(1.5), '1.5 hrs');
  assert.equal(formatDuration(5), '5 hrs');
});

test('validateBookingForm catches missing required fields and accepts valid input', () => {
  const invalid = validateBookingForm({
    driverName: '',
    phone: '123',
    vehicleModel: '',
    dropOffDate: '',
    dropOffSlot: '07:30 – Morning Drop-off',
    notes: '',
  });
  assert.ok(invalid.driverName);
  assert.ok(invalid.phone);
  assert.ok(invalid.vehicleModel);
  assert.ok(invalid.dropOffDate);

  const valid = validateBookingForm({
    driverName: 'Tatenda Moyo',
    phone: '+263 77 412 8904',
    vehicleModel: '2016 Toyota Corolla Axio',
    dropOffDate: '2026-12-28',
    dropOffSlot: '07:30 – Morning Drop-off',
    notes: 'Slight rattle on front left over bumps',
  });
  assert.deepEqual(valid, {});
});

test('generateBookingRef and buildWhatsAppBookingUrl produce expected formatted output', () => {
  const ref = generateBookingRef(1048);
  assert.equal(ref, 'CMW-2048');

  const estimate = calculateEstimate('sedan', ['minor-service', 'diagnostics'], 'oem');
  const url = buildWhatsAppBookingUrl({
    reference: ref,
    driverName: 'Rumbidzai Sithole',
    phone: '+263 77 900 1234',
    vehicleModel: '2017 Mazda CX-5',
    dropOffDate: '2026-12-29',
    dropOffSlot: '07:30 – Morning Drop-off',
    notes: 'Check battery voltage too',
    estimate,
  });

  assert.ok(url.startsWith('https://wa.me/263774128904?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /CMW-2048/);
  assert.match(decoded, /OEM \/ Genuine/);
  assert.match(decoded, /2017 Mazda CX-5/);
  assert.match(decoded, /Minor Service/);
});
