import AsyncStorage from '@react-native-async-storage/async-storage';
import { useUser } from '@clerk/expo';
import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';

export type SpaceType = 'personal' | 'business' | 'goal' | 'investment' | 'community';

export type AfroNexusSpace = {
  id: string;
  type: SpaceType;
  name: string;
  purpose: string;
  target?: string;
  balance: number;
  progress: number;
  color: string;
};

export type LinkedAccount = {
  id: string;
  name: string;
  institution: string;
  last4: string;
  currency: string;
  isPrimary: boolean;
};

export type AfroNexusTransfer = {
  id: string;
  recipientId: string;
  amount: number;
  currency: string;
  direction: 'sent' | 'received';
  createdAt: string;
  status: 'pending' | 'complete';
};

export type AfroNexusProfile = {
  userId: string;
  afronexusId: string;
  displayName: string;
  email: string;
  spaces: AfroNexusSpace[];
  linkedAccounts: LinkedAccount[];
  transfers: AfroNexusTransfer[];
};

type CreateSpaceInput = Pick<AfroNexusSpace, 'type' | 'name' | 'purpose'> & { target?: string };
type AddAccountInput = Pick<LinkedAccount, 'name' | 'institution' | 'last4' | 'currency'>;

type AfroNexusContextValue = {
  profile: AfroNexusProfile | null;
  isLoading: boolean;
  createSpace: (input: CreateSpaceInput) => void;
  addLinkedAccount: (input: AddAccountInput) => void;
  setPrimaryAccount: (accountId: string) => void;
  recordTransfer: (input: Omit<AfroNexusTransfer, 'id' | 'createdAt' | 'status'>) => void;
};

const AfroNexusContext = createContext<AfroNexusContextValue | null>(null);

const palette = {
  green: '#8ee532',
  blue: '#5a8ff0',
  purple: '#8b6dff',
  gold: '#f1c64b',
  teal: '#59d8c8',
};

function createAfroNexusId() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = Array.from({ length: 8 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  return `ANX-${part.slice(0, 4)}-${part.slice(4)}`;
}

function createDefaultProfile(userId: string, displayName: string, email: string): AfroNexusProfile {
  return {
    userId,
    afronexusId: createAfroNexusId(),
    displayName: displayName || 'AfroNexus member',
    email,
    spaces: [
      { id: 'personal', type: 'personal', name: 'Personal', purpose: 'Everyday spending', balance: 28560, progress: 0.72, color: palette.green },
      { id: 'business', type: 'business', name: 'Business', purpose: 'Business operations', balance: 12400, progress: 0.46, color: palette.blue },
      { id: 'goals', type: 'goal', name: 'Goals', purpose: 'Build a home buffer', balance: 9780, progress: 0.64, color: palette.purple },
      { id: 'investment', type: 'investment', name: 'Investment', purpose: 'Long-term growth', balance: 42300, progress: 0.34, color: palette.gold },
    ],
    linkedAccounts: [
      { id: 'afronexus-wallet', name: 'AfroNexus Wallet', institution: 'AfroNexus', last4: '0000', currency: 'ZAR', isPrimary: true },
    ],
    transfers: [],
  };
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function AfroNexusProvider({ children }: { children: ReactNode }) {
  const { user, isLoaded } = useUser();
  const userId = user?.id ?? null;
  const displayName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
  const email = user?.primaryEmailAddress?.emailAddress ?? '';
  const [profile, setProfile] = useState<AfroNexusProfile | null>(null);
  const [loadedForUser, setLoadedForUser] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadProfile() {
      if (!isLoaded || !userId) {
        setProfile(null);
        setLoadedForUser(null);
        return;
      }
      setLoadedForUser(null);
      const stored = await AsyncStorage.getItem(`afronexus-profile:${userId}`);
      if (cancelled) return;
      setProfile(stored ? JSON.parse(stored) as AfroNexusProfile : createDefaultProfile(userId, displayName, email));
      setLoadedForUser(userId);
    }
    void loadProfile();
    return () => {
      cancelled = true;
    };
  }, [email, displayName, isLoaded, userId]);

  useEffect(() => {
    if (!profile || !loadedForUser || profile.userId !== loadedForUser) return;
    void AsyncStorage.setItem(`afronexus-profile:${profile.userId}`, JSON.stringify(profile));
  }, [loadedForUser, profile]);

  const value = useMemo<AfroNexusContextValue>(() => ({
    profile,
    isLoading: !isLoaded || (!!userId && loadedForUser !== userId),
    createSpace: (input) => {
      setProfile((current) => current ? {
        ...current,
        spaces: [...current.spaces, {
          ...input,
          id: makeId('space'),
          balance: 0,
          progress: 0,
          color: input.type === 'business' ? palette.blue : input.type === 'investment' ? palette.gold : input.type === 'goal' ? palette.purple : input.type === 'community' ? palette.teal : palette.green,
        }],
      } : current);
    },
    addLinkedAccount: (input) => {
      setProfile((current) => current ? {
        ...current,
        linkedAccounts: [...current.linkedAccounts, { ...input, id: makeId('account'), isPrimary: current.linkedAccounts.length === 0 }],
      } : current);
    },
    setPrimaryAccount: (accountId) => {
      setProfile((current) => current ? {
        ...current,
        linkedAccounts: current.linkedAccounts.map((account) => ({ ...account, isPrimary: account.id === accountId })),
      } : current);
    },
    recordTransfer: (input) => {
      setProfile((current) => current ? {
        ...current,
        transfers: [{ ...input, id: makeId('transfer'), createdAt: new Date().toISOString(), status: 'complete' }, ...current.transfers],
      } : current);
    },
  }), [isLoaded, loadedForUser, profile, userId]);

  return <AfroNexusContext.Provider value={value}>{children}</AfroNexusContext.Provider>;
}

export function useAfroNexus() {
  const context = useContext(AfroNexusContext);
  if (!context) throw new Error('useAfroNexus must be used within AfroNexusProvider');
  return context;
}