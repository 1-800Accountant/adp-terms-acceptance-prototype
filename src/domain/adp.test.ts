import { describe, expect, it } from 'vitest';
import {
  ASSOCIATE,
  CLIENT,
  buildAcceptPayload,
  formatIsoDate,
  mockReferenceId,
  todayIso,
} from './adp';

describe('buildAcceptPayload', () => {
  it('always builds a CAA authorization with the seeded client and associate', () => {
    const payload = buildAcceptPayload({
      accepted: true,
      legalName: 'Wade Hansen',
      signature: 'data:image/png;base64,AAAA',
      date: '2026-07-22',
    });
    expect(payload.authorizationType).toBe('CAA');
    expect(payload.acceptanceIndicator).toBe(true);
    expect(payload.clientID).toBe(CLIENT.clientID);
    expect(payload.associateID).toBe(ASSOCIATE.associateID);
    expect(payload.date).toBe('2026-07-22');
    expect(payload.signature).toBe('data:image/png;base64,AAAA');
  });

  it('carries the acceptance flag and an empty signature through when unsigned', () => {
    const payload = buildAcceptPayload({
      accepted: false,
      legalName: '',
      signature: '',
      date: '2026-07-22',
    });
    expect(payload.acceptanceIndicator).toBe(false);
    expect(payload.signature).toBe('');
  });
});

describe('date helpers', () => {
  it('formats an ISO date as a human string', () => {
    expect(formatIsoDate('2026-07-22')).toBe('July 22, 2026');
  });

  it('produces a zero-padded ISO date', () => {
    expect(todayIso(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});

describe('mockReferenceId', () => {
  it('derives a CAA reference from the numeric part of the client id', () => {
    expect(mockReferenceId('CLT-4821990')).toBe('CAA-4821990');
  });
});
