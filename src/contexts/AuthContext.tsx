import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { auth, db, UserProfile, isDemoMode } from '../lib/firebase';
import {
  User,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

type AuthContextType = {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  signInAsGuest: () => Promise<void>;
  setProfile: (profile: UserProfile | null) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        await loadProfile(user.uid);
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const loadProfile = async (userId: string) => {
    try {
      const docRef = doc(db, 'users', userId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
      } else {
        console.warn('No profile found for user:', userId);
        setProfile(null);
      }
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (email: string, password: string, username: string) => {
    if (isDemoMode) {
      await signInAsGuest();
      return;
    }
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    if (user) {
      const profileData: UserProfile = {
        id: user.uid,
        username,
        total_xp: 0,
        level: 1,
        current_streak: 0,
        longest_streak: 0,
        last_activity: new Date().toISOString(),
        created_at: new Date().toISOString()
      };

      await setDoc(doc(db, 'users', user.uid), {
        ...profileData,
        last_activity: serverTimestamp(),
        created_at: serverTimestamp()
      });

      setProfile(profileData);
    }
  };

  const signIn = async (email: string, password: string) => {
    if (isDemoMode) {
      await signInAsGuest();
      return;
    }
    await signInWithEmailAndPassword(auth, email, password);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setProfile(null);
    setUser(null);
  };

  const signInAsGuest = async () => {
    setLoading(true);
    const guestUser = {
      uid: 'guest-user',
      email: 'guest@example.com',
      displayName: 'Guest Learner',
      // Minimal User interface fields required
      emailVerified: true,
      isAnonymous: false,
      metadata: {},
      providerData: [],
      refreshToken: '',
      tenantId: null,
      delete: async () => { },
      getIdToken: async () => '',
      getIdTokenResult: async () => ({} as never),
      reload: async () => { },
      toJSON: () => ({}),
      phoneNumber: null,
      photoURL: null,
      providerId: 'firebase',
    } as unknown as import('firebase/auth').User;

    const guestProfile: UserProfile = {
      id: 'guest-user',
      username: 'Guest Learner',
      total_xp: 1250,
      level: 2,
      current_streak: 3,
      longest_streak: 5,
      last_activity: new Date().toISOString(),
      created_at: new Date().toISOString()
    };

    setUser(guestUser);
    setProfile(guestProfile);
    setLoading(false);
  };

  return (
    <AuthContext.Provider value={{ user, profile, loading, signUp, signIn, signOut, signInAsGuest, setProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
