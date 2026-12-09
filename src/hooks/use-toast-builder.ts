"use client";

import { useReducer } from "react";
import { builderReducer, createInitialBuilderState } from "@/lib/toast/builder-reducer";

export function useToastBuilder() {
  const [state, dispatch] = useReducer(builderReducer, undefined, createInitialBuilderState);
  return { state, dispatch };
}
