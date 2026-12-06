// Firebase web configuration is public identification, not a secret. Access to
// community data is enforced by the Community Admin backend and Firebase rules.
export const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? 'AIzaSyAfSMvaY22D-bGyzpoggDf2mL4_OKDVbtI',
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ??
    'gdg-sri-lanka-community.firebaseapp.com',
  projectId:
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ?? 'gdg-sri-lanka-community',
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ??
    'gdg-sri-lanka-community.firebasestorage.app',
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '1008194287659',
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ??
    '1:1008194287659:web:34e965d70add43daaa926e',
};

export const communityAdminOrigin =
  process.env.NEXT_PUBLIC_COMMUNITY_ADMIN_ORIGIN ??
  (process.env.NODE_ENV === 'development'
    ? 'https://community-admin-dev--gdg-sri-lanka-community.asia-southeast1.hosted.app'
    : 'https://admin.gdgsrilanka.org');
