"use client";

import { useMemo } from "react";

import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export function useOptionalSupabase() {
  return useMemo(
    () => (isSupabaseConfigured() ? createBrowserSupabaseClient() : null),
    []
  );
}
