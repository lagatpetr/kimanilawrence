"use client";

import { useSyncExternalStore } from "react";
import { getContactEmail } from "@/lib/contact";

const subscribe = () => () => {};

export function useContactEmail() {
  return useSyncExternalStore(subscribe, getContactEmail, () => "");
}

export function EmailLink() {
  const email = useContactEmail();
  return email ? <a href={`mailto:${email}`}>{email}</a> : <span>Email Lawrence</span>;
}
