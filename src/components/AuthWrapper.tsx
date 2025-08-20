import React, { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import ProfileSetup from './ProfileSetup';

interface AuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const { firebaseUser, user, loading, signIn } = useAuth();

  useEffect(() => {
    if (!firebaseUser && !loading) {
      signIn();
    }
  }, [firebaseUser, loading, signIn]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!firebaseUser) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Connecting to the community...</p>
          <button
            onClick={signIn}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Join Community
          </button>
        </div>
      </div>
    );
  }

  if (!user) {
    return <ProfileSetup />;
  }

  return <>{children}</>;
};

export default AuthWrapper;