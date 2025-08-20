import { useState, useEffect } from 'react';
import { User as FirebaseUser, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { User } from '../types';

export const useAuth = () => {
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        // Check if user has a profile
        const userDoc = await getDoc(doc(db, 'users', firebaseUser.uid));
        if (userDoc.exists()) {
          setUser(userDoc.data() as User);
        } else {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signIn = async () => {
    try {
      // Generate a random email and password for anonymous-like behavior
      const randomId = Math.random().toString(36).substring(2, 15);
      const email = `user${randomId}@community.local`;
      const password = `password${randomId}`;
      
      try {
        await createUserWithEmailAndPassword(auth, email, password);
      } catch (error: any) {
        // If user already exists, try to sign in
        if (error.code === 'auth/email-already-in-use') {
          await signInWithEmailAndPassword(auth, email, password);
        } else {
          throw error;
        }
      }
    } catch (error) {
      console.error('Error signing in:', error);
    }
  };

  const createProfile = async (name: string, houseNumber: string) => {
    if (!firebaseUser) return;

    const userData: User = {
      id: firebaseUser.uid,
      name,
      houseNumber,
      createdAt: new Date(),
    };

    await setDoc(doc(db, 'users', firebaseUser.uid), userData);
    setUser(userData);
  };

  const resetProfile = async () => {
    if (!firebaseUser) return;
    
    try {
      // Delete the user profile from Firestore
      await deleteDoc(doc(db, 'users', firebaseUser.uid));
      setUser(null);
    } catch (error) {
      console.error('Error resetting profile:', error);
    }
  };
  return { firebaseUser, user, loading, signIn, createProfile, resetProfile };
};