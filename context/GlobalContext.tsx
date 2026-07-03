import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STUDENT, EDUCATION_HISTORY, ACTIVITIES, Education, Activity } from '@/app/constans/data';

export interface ProfileData {
  name: string;
  nameShort: string;
  nim: string;
  university: string;
  faculty: string;
  prodi: string;
  status: string;
  semester: string;
  address: string;
  email: string;
  phone: string;
  bio: string;
  initials: string;
  skills: string[];
  linkedin: string;
  github: string;
  instagram?: string;
  photo?: string;
}

interface GlobalContextProps {
  profile: ProfileData;
  updateProfile: (data: Partial<ProfileData>) => void;

  educationList: Education[];
  addEducation: (data: Omit<Education, 'id'>) => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  deleteEducation: (id: string) => void;

  activityList: Activity[];
  addActivity: (data: Omit<Activity, 'id'>) => void;
  updateActivity: (id: string, data: Partial<Activity>) => void;
  deleteActivity: (id: string) => void;
  toggleActivityDone: (id: string) => void;
}

const GlobalContext = createContext<GlobalContextProps | undefined>(undefined);

const STORAGE_KEYS = {
  PROFILE: '@portfolioku_profile',
  EDUCATION: '@portfolioku_education',
  ACTIVITIES: '@portfolioku_activities',
};

const DEFAULT_PROFILE: ProfileData = {
  ...STUDENT,
  prodi: 'Ilmu Komputer',
};

export const GlobalProvider = ({ children }: { children: ReactNode }) => {
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [educationList, setEducationList] = useState<Education[]>(EDUCATION_HISTORY);
  const [activityList, setActivityList] = useState<Activity[]>(ACTIVITIES);
  const [loaded, setLoaded] = useState(false);

  // Load data from AsyncStorage on startup
  useEffect(() => {
    const load = async () => {
      try {
        const [storedProfile, storedEdu, storedActivities] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.PROFILE),
          AsyncStorage.getItem(STORAGE_KEYS.EDUCATION),
          AsyncStorage.getItem(STORAGE_KEYS.ACTIVITIES),
        ]);

        if (storedProfile) {
          const parsed = JSON.parse(storedProfile);
          setProfile({ ...DEFAULT_PROFILE, ...parsed });
        }
        if (storedEdu) setEducationList(JSON.parse(storedEdu));
        if (storedActivities) setActivityList(JSON.parse(storedActivities));
      } catch (e) {
        console.warn('Failed to load data from storage:', e);
      } finally {
        setLoaded(true);
      }
    };
    load();
  }, []);

  // Persist profile to AsyncStorage whenever it changes (skip initial load)
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile)).catch(console.warn);
  }, [profile, loaded]);

  // Persist education list
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.EDUCATION, JSON.stringify(educationList)).catch(console.warn);
  }, [educationList, loaded]);

  // Persist activity list
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activityList)).catch(console.warn);
  }, [activityList, loaded]);

  const updateProfile = (data: Partial<ProfileData>) => {
    setProfile((prev) => {
      const updated = { ...prev, ...data };
      // Auto-regenerate initials if name changed and initials wasn't explicitly set
      if (data.name && !data.initials) {
        const words = data.name.trim().split(' ');
        updated.initials = (words[0]?.[0] || '') + (words[1]?.[0] || '');
        updated.initials = updated.initials.toUpperCase();
      }
      return updated;
    });
  };

  // Education CRUD
  const addEducation = (data: Omit<Education, 'id'>) => {
    const newId = Date.now().toString();
    setEducationList((prev) => [...prev, { ...data, id: newId }]);
  };

  const updateEducation = (id: string, data: Partial<Education>) => {
    setEducationList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteEducation = (id: string) => {
    setEducationList((prev) => prev.filter((item) => item.id !== id));
  };

  // Activity CRUD
  const addActivity = (data: Omit<Activity, 'id'>) => {
    const newId = Date.now().toString();
    setActivityList((prev) => [...prev, { ...data, id: newId }]);
  };

  const updateActivity = (id: string, data: Partial<Activity>) => {
    setActivityList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...data } : item))
    );
  };

  const deleteActivity = (id: string) => {
    setActivityList((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleActivityDone = (id: string) => {
    setActivityList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  return (
    <GlobalContext.Provider
      value={{
        profile,
        updateProfile,
        educationList,
        addEducation,
        updateEducation,
        deleteEducation,
        activityList,
        addActivity,
        updateActivity,
        deleteActivity,
        toggleActivityDone,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobal = () => {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error('useGlobal must be used within a GlobalProvider');
  }
  return context;
};
