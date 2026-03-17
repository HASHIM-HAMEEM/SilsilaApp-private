/**
 * Firebase Authentication service for Silsila.
 * Supports: email/password sign-in, sign-up, Google Sign-In (popup), email verification, sign-out.
 * On first sign-in, creates a Firestore user document.
 */
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithCredential,
  signInWithPopup,
  sendEmailVerification,
  sendPasswordResetEmail,
  onAuthStateChanged,
  updateProfile as updateFirebaseProfile,
  type User as FirebaseUser,
  type Unsubscribe,
} from 'firebase/auth';
import { Platform } from 'react-native';
import { auth } from './firebase';
import { getUser, createUser, setUser } from './firestore';
import type { User } from '@/types';

// ─── Admin email — auto-assigned admin role ───────────────────────────────────
const ADMIN_EMAIL = 'admin@silsila.app';

// ─── Map Firebase user to app User ───────────────────────────────────────────
async function resolveAppUser(firebaseUser: FirebaseUser): Promise<User> {
  // Check if Firestore user doc exists
  const existing = await getUser(firebaseUser.uid);
  if (existing) return existing;

  // First sign-in — create Firestore user doc
  const isAdmin = firebaseUser.email?.toLowerCase() === ADMIN_EMAIL;
  const newUser: Omit<User, 'id'> = {
    role: isAdmin ? 'admin' : 'user',
    fullName: firebaseUser.displayName ?? firebaseUser.email?.split('@')[0] ?? 'User',
    email: firebaseUser.email ?? '',
    phone: firebaseUser.phoneNumber ?? '',
    avatarUrl: firebaseUser.photoURL ?? undefined,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  await createUser(firebaseUser.uid, newUser);
  return { id: firebaseUser.uid, ...newUser };
}

// ─── Email/Password Sign-In ───────────────────────────────────────────────────
export async function signInWithEmail(
  email: string,
  password: string,
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const user = await resolveAppUser(cred.user);
    return { success: true, user };
  } catch (err: unknown) {
    const code = (err as { code?: string }).code ?? '';
    const messages: Record<string, string> = {
      'auth/user-not-found': 'No account found with that email.',
      'auth/wrong-password': 'Incorrect password.',
      'auth/invalid-credential': 'Incorrect email or password.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
      'auth/user-disabled': 'This account has been disabled.',
      'auth/invalid-email': 'Please enter a valid email address.',
    };
    return { success: false, error: messages[code] ?? 'Sign-in failed. Please try again.' };
  }
}

// ─── Email/Password Sign-Up ───────────────────────────────────────────────────
export async function signUpWithEmail(data: {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const cred = await createUserWithEmailAndPassword(auth, data.email, data.password);
    // Update Firebase display name
    await updateFirebaseProfile(cred.user, { displayName: data.fullName });
    // Send email verification
    await sendEmailVerification(cred.user);
    // Create Firestore user doc
    const isAdmin = data.email.toLowerCase() === ADMIN_EMAIL;
    const newUser: Omit<User, 'id'> = {
      role: isAdmin ? 'admin' : 'user',
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await createUser(cred.user.uid, newUser);
    return { success: true, user: { id: cred.user.uid, ...newUser } };
  } catch (err: unknown) {
    const error = err as any;
    const code = error?.code ?? '';
    const message = error?.message ?? '';
    console.error('[signUpWithEmail] Error:', { code, message, error });
    const messages: Record<string, string> = {
      'auth/email-already-in-use': 'An account with this email already exists.',
      'auth/weak-password': 'Password must be at least 6 characters.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/operation-not-allowed': 'Email/password sign-up is disabled.',
      'auth/network-request-failed': 'Network error. Please check your connection.',
    };
    const errorMsg = messages[code] ?? message ?? 'Sign-up failed. Please try again.';
    return { success: false, error: errorMsg };
  }
}

// ─── Send Password Reset Email ─────────────────────────────────────────────────
export async function sendPasswordReset(email: string): Promise<{ success: boolean; error?: string }> {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (err: unknown) {
    const code = (err as { code?: string }).code ?? '';
    const messages: Record<string, string> = {
      'auth/user-not-found': 'No account found with that email.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
    };
    return { success: false, error: messages[code] ?? 'Failed to send reset email. Please try again.' };
  }
}

// ─── Google Sign-In (via expo-auth-session token exchange — native only) ──────
export async function signInWithGoogleCredential(
  idToken: string,
): Promise<{ success: boolean; user?: User; error?: string }> {
  try {
    const credential = GoogleAuthProvider.credential(idToken);
    const cred = await signInWithCredential(auth, credential);
    const user = await resolveAppUser(cred.user);
    return { success: true, user };
  } catch (err: unknown) {
    const code = (err as { code?: string }).code ?? '';
    return { success: false, error: `Google sign-in failed (${code}). Please try again.` };
  }
}

// ─── Google Sign-In (via Firebase signInWithPopup — web & Expo Go) ────────────
export async function signInWithGooglePopup(): Promise<{ success: boolean; user?: User; error?: string }> {
  if (Platform.OS !== 'web') {
    return { success: false, error: 'Google sign-in is currently available on web only.' };
  }

  try {
    const provider = new GoogleAuthProvider();
    provider.addScope('email');
    provider.addScope('profile');
    const cred = await signInWithPopup(auth, provider);
    const user = await resolveAppUser(cred.user);
    return { success: true, user };
  } catch (err: unknown) {
    const code = (err as { code?: string }).code ?? '';
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return { success: false, error: 'Sign-in was cancelled.' };
    }
    return { success: false, error: `Google sign-in failed (${code}). Please try again.` };
  }
}

// ─── Sign Out ─────────────────────────────────────────────────────────────────
export async function signOut(): Promise<void> {
  await firebaseSignOut(auth);
}

export async function saveUserProfile(user: User): Promise<User> {
  const currentUser = auth.currentUser;

  if (!currentUser || currentUser.uid !== user.id) {
    throw new Error('No authenticated user is available.');
  }

  const fullName = user.fullName.trim();
  if (!fullName) {
    throw new Error('Full name is required.');
  }

  const nextUser: Omit<User, 'id'> = {
    role: user.role,
    fullName,
    email: user.email,
    phone: user.phone?.trim() || undefined,
    avatarUrl: user.avatarUrl,
    createdAt: user.createdAt,
    updatedAt: new Date().toISOString(),
  };

  if (currentUser.displayName !== nextUser.fullName) {
    await updateFirebaseProfile(currentUser, { displayName: nextUser.fullName });
  }

  await setUser(user.id, nextUser);
  return { id: user.id, ...nextUser };
}

// ─── Auth State Listener ──────────────────────────────────────────────────────
export function onAuthStateChange(
  callback: (user: User | null, loading: boolean) => void,
): Unsubscribe {
  return onAuthStateChanged(auth, async (firebaseUser) => {
    if (!firebaseUser) {
      callback(null, false);
      return;
    }
    try {
      const user = await resolveAppUser(firebaseUser);
      callback(user, false);
    } catch {
      callback(null, false);
    }
  });
}
