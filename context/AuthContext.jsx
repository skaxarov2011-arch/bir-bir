"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { normalizeUzPhone, isValidUzPhone } from "@/utils/phoneMask";

const AuthContext = createContext(null);

const USERS_DB_KEY = "birbir_users_db_v1";
const CURRENT_USER_KEY = "birbir_current_user_v1";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem(CURRENT_USER_KEY);
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch {}
  }, []);

  const getUsersDB = () => {
    try {
      const raw = localStorage.getItem(USERS_DB_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveUsersDB = (users) => {
    try {
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(users));
    } catch {}
  };

  const signUp = ({ name, phone, password }) => {
    const cleanName = (name || "").trim();
    const normPhone = normalizeUzPhone(phone);

    if (cleanName.length < 2) {
      return { ok: false, error: "Ism kamida 2 ta harfdan iborat bo‘lishi kerak." };
    }
    if (!isValidUzPhone(normPhone)) {
      return { ok: false, error: "To‘liq O‘zbekiston (+998) raqamini kiriting." };
    }
    if (!password || password.length < 4) {
      return { ok: false, error: "Parol kamida 4 ta belgidan iborat bo‘lishi kerak." };
    }

    const db = getUsersDB();
    const exists = db.find((u) => u.phone === normPhone);
    if (exists) {
      return { ok: false, error: "Bu telefon raqam allaqachon ro‘yxatdan o‘tgan." };
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: cleanName,
      phone: normPhone,
      password,
    };

    saveUsersDB([...db, newUser]);

    const sessionUser = { id: newUser.id, name: newUser.name, phone: newUser.phone };
    setUser(sessionUser);
    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    } catch {}

    return { ok: true };
  };

  const signIn = ({ phone, password }) => {
    const normPhone = normalizeUzPhone(phone);
    if (!isValidUzPhone(normPhone)) {
      return { ok: false, error: "Telefon raqamni to‘liq kiriting." };
    }

    const db = getUsersDB();
    const found = db.find((u) => u.phone === normPhone && u.password === password);
    if (!found) {
      return { ok: false, error: "Telefon raqam yoki parol noto‘g‘ri." };
    }

    const sessionUser = { id: found.id, name: found.name, phone: found.phone };
    setUser(sessionUser);
    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(sessionUser));
    } catch {}

    return { ok: true };
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem(CURRENT_USER_KEY);
    } catch {}
  };

  const updateProfile = ({ name, password }) => {
    if (!user) return { ok: false, error: "Tizimga kirmagansiz." };
    const cleanName = (name || "").trim();
    if (cleanName.length < 2) {
      return { ok: false, error: "Ism kamida 2 ta harfdan iborat bo‘lishi kerak." };
    }

    const db = getUsersDB();
    const updatedDb = db.map((u) => {
      if (u.id !== user.id) return u;
      return {
        ...u,
        name: cleanName,
        password: password && password.length >= 4 ? password : u.password,
      };
    });
    saveUsersDB(updatedDb);

    const updatedSession = { ...user, name: cleanName };
    setUser(updatedSession);
    try {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedSession));
    } catch {}

    return { ok: true };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
