import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

export const WORKSPACE_SCOPES = [
  'https://www.googleapis.com/auth/drive.readonly',
  'https://www.googleapis.com/auth/gmail.readonly',
  'https://www.googleapis.com/auth/calendar.readonly',
  'https://www.googleapis.com/auth/spreadsheets.readonly',
  'https://www.googleapis.com/auth/documents.readonly',
];

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
for (const scope of WORKSPACE_SCOPES) {
  googleProvider.addScope(scope);
}
googleProvider.setCustomParameters({
  prompt: 'select_account',
});

let isSigningIn = false;
// Store access token strictly in memory (never in localStorage or sessionStorage)
let cachedAccessToken: string | null = null;

export interface WorkspaceUserInfo {
  uid: string;
  email: string | null;
  displayName: string | null;
}

function toUserInfo(user: User): WorkspaceUserInfo {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
  };
}

export function initWorkspaceAuth(
  onAuthSuccess?: (user: WorkspaceUserInfo, token: string) => void,
  onAuthCleared?: (user: WorkspaceUserInfo | null) => void
) {
  return onAuthStateChanged(auth, (user: User | null) => {
    if (user) {
      if (cachedAccessToken) {
        onAuthSuccess?.(toUserInfo(user), cachedAccessToken);
      } else if (!isSigningIn) {
        cachedAccessToken = null;
        onAuthCleared?.(toUserInfo(user));
      }
    } else {
      cachedAccessToken = null;
      onAuthCleared?.(null);
    }
  });
}

export async function googleSignIn(): Promise<{
  user: WorkspaceUserInfo;
  accessToken: string;
}> {
  isSigningIn = true;
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (!credential?.accessToken) {
      throw new Error('Could not obtain Google Workspace access token. Please try again.');
    }
    cachedAccessToken = credential.accessToken;
    return {
      user: toUserInfo(result.user),
      accessToken: cachedAccessToken,
    };
  } finally {
    isSigningIn = false;
  }
}

export function getWorkspaceAccessToken(): string | null {
  return cachedAccessToken;
}

export async function workspaceLogout(): Promise<void> {
  cachedAccessToken = null;
  await auth.signOut();
}
