import type { User } from 'firebase/auth';
import { communityAdminOrigin } from './firebase-config';

export type PublicCommunityEvent = {
  id: string;
  name: string;
  type: 'devfest' | 'io-extended' | 'build-with-ai' | 'wtm' | 'meetup' | 'other';
  description: string;
  startDate: string;
  endDate: string;
  venue: string;
  timezone: string;
  state: 'ongoing' | 'upcoming';
  actionUrl?: string;
  actionLabel?: 'tickets' | 'details';
};

export type RegisteredCommunityMember = {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string | null;
};

export type PublicCommunityTeamMember = {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  profileUrl: string;
};

export type PublicCommunityPartner = {
  id: string;
  name: string;
  logoUrl: string;
};

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const EVENT_TYPES = new Set(['devfest', 'io-extended', 'build-with-ai', 'wtm', 'meetup', 'other']);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPublicEvent(value: unknown): value is PublicCommunityEvent {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.type === 'string' &&
    EVENT_TYPES.has(value.type) &&
    typeof value.description === 'string' &&
    typeof value.startDate === 'string' &&
    ISO_DATE.test(value.startDate) &&
    typeof value.endDate === 'string' &&
    ISO_DATE.test(value.endDate) &&
    typeof value.venue === 'string' &&
    typeof value.timezone === 'string' &&
    (value.state === 'ongoing' || value.state === 'upcoming') &&
    (value.actionUrl === undefined || isSafePublicUrl(value.actionUrl)) &&
    (value.actionLabel === undefined ||
      value.actionLabel === 'tickets' ||
      value.actionLabel === 'details')
  );
}

function isSafePublicUrl(value: unknown) {
  return typeof value === 'string' && (value === '' || /^https:\/\/[^\s]+$/i.test(value));
}

function isPublicTeamMember(value: unknown): value is PublicCommunityTeamMember {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.role === 'string' &&
    typeof value.bio === 'string' &&
    isSafePublicUrl(value.photoUrl) &&
    isSafePublicUrl(value.profileUrl)
  );
}

function isPublicPartner(value: unknown): value is PublicCommunityPartner {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isSafePublicUrl(value.logoUrl)
  );
}

export async function fetchCommunityEvents(signal?: AbortSignal) {
  const response = await fetch(`${communityAdminOrigin}/api/events.json`, {
    signal,
  });
  if (!response.ok) throw new Error('Community events are temporarily unavailable.');
  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.events)) throw new Error('The community events response was invalid.');
  return body.events.filter(isPublicEvent);
}

export async function fetchCommunityTeam(signal?: AbortSignal) {
  const response = await fetch(`${communityAdminOrigin}/api/team.json`, {
    signal,
  });
  if (!response.ok) throw new Error('Community team details are unavailable.');
  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.team)) throw new Error('The community team response was invalid.');
  return body.team.filter(isPublicTeamMember);
}

export async function fetchCommunityPartners(signal?: AbortSignal) {
  const response = await fetch(`${communityAdminOrigin}/api/partners.json`, {
    signal,
  });
  if (!response.ok) throw new Error('Community partners are temporarily unavailable.');
  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.partners)) throw new Error('The community partners response was invalid.');
  return body.partners.filter(isPublicPartner);
}

export async function registerCommunityMember(account: User): Promise<RegisteredCommunityMember> {
  const idToken = await account.getIdToken();
  const response = await fetch(`${communityAdminOrigin}/api/members/register`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${idToken}` },
  });
  const body: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const message = isRecord(body) && typeof body.error === 'string' ? body.error : 'We could not save your membership.';
    throw new Error(message);
  }
  if (!isRecord(body) || !isRecord(body.member)) throw new Error('The membership response was invalid.');
  const member = body.member;
  if (typeof member.uid !== 'string' || typeof member.email !== 'string' || typeof member.displayName !== 'string' || !(typeof member.photoURL === 'string' || member.photoURL === null))
    throw new Error('The membership response was invalid.');
  return member as RegisteredCommunityMember;
}
