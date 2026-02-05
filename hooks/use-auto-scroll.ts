"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseAutoScrollOptions {
  enabled?: boolean;
  speed?: number; // pixels per second
  initialDelay?: number;
  alternateDirection?: boolean;
  resetKey?: string | number;
  slideId?: string; // Stable identifier for the slide
}

interface ScrollState {
  position: number;
  direction: "down" | "up";
}

// Global map to persist scroll states across slide changes
const scrollStateMap = new Map<string, ScrollState>();

export function useAutoScroll({
  enabled = true,
  speed = 20,
  initialDelay = 2000,
  alternateDirection = true,
  resetKey,
  slideId = "default",
}: UseAutoScrollOptions = {}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(undefined);
  const lastTimestampRef = useRef<number>(undefined);
  const hasStartedRef = useRef(false);
  const visitCountRef = useRef(0);
  
  // Use slideId as the stable key for scroll state
  const stateKey = slideId;
  
  // Get or initialize scroll state
  const getScrollState = useCallback((): ScrollState => {
    const existing = scrollStateMap.get(stateKey);
    if (existing) return existing;
    
    const initial: ScrollState = {
      position: 0,
      direction: "down",
    };
    scrollStateMap.set(stateKey, initial);
    return initial;
  }, [stateKey]);

  const updateScrollState = useCallback((updates: Partial<ScrollState>) => {
    const current = getScrollState();
    scrollStateMap.set(stateKey, { ...current, ...updates });
  }, [stateKey, getScrollState]);

  // Track visit count changes for direction alternation
  useEffect(() => {
    if (resetKey !== undefined && alternateDirection) {
      visitCountRef.current += 1;
      console.log("[v0] Reset key changed for", slideId, "visit count:", visitCountRef.current);
      if (visitCountRef.current > 1) {
        const state = getScrollState();
        const newDirection = state.direction === "down" ? "up" : "down";
        console.log("[v0] Alternating direction from", state.direction, "to", newDirection);
        updateScrollState({ 
          direction: newDirection 
        });
      }
    }
  }, [resetKey, alternateDirection, getScrollState, updateScrollState, slideId]);

  // Register item ref for backward compatibility
  const registerItem = useCallback((_index: number, _element: HTMLElement | null) => {
    // No-op for simplified version
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !enabled) return;

    hasStartedRef.current = false;
    lastTimestampRef.current = undefined;
    
    const state = getScrollState();
    const maxScroll = container.scrollHeight - container.clientHeight;
    
    console.log("[v0] useAutoScroll init:", {
      slideId,
      savedPosition: state.position,
      savedDirection: state.direction,
      maxScroll,
      containerHeight: container.clientHeight,
      scrollHeight: container.scrollHeight,
    });
    
    // Restore to last known position if it exists and is valid
    // Otherwise start from the appropriate edge based on direction
    if (state.position > 0 && state.position <= maxScroll) {
      console.log("[v0] Restoring position:", state.position);
      container.scrollTop = state.position;
    } else if (state.position === 0 && state.direction === "up") {
      // If we were at position 0 but scrolling upward, start from bottom
      console.log("[v0] Starting from bottom");
      container.scrollTop = maxScroll;
    } else {
      // Start from top
      console.log("[v0] Starting from top");
      container.scrollTop = 0;
    }

    const delayTimeout = setTimeout(() => {
      hasStartedRef.current = true;
      console.log("[v0] Auto-scroll started for", slideId);
      
      const animate = (timestamp: number) => {
        if (!hasStartedRef.current) {
          return;
        }

        const container = containerRef.current;
        if (!container) return;

        if (!lastTimestampRef.current) {
          lastTimestampRef.current = timestamp;
        }
        const deltaTime = timestamp - lastTimestampRef.current;
        lastTimestampRef.current = timestamp;

        const currentState = getScrollState();
        const maxScroll = container.scrollHeight - container.clientHeight;
        const currentScroll = container.scrollTop;

        // Simple constant speed scrolling
        const scrollAmount = (speed * deltaTime) / 1000;

        let newScroll: number;
        let shouldContinue = true;

        if (currentState.direction === "down") {
          newScroll = Math.min(currentScroll + scrollAmount, maxScroll);
          if (newScroll >= maxScroll - 1) {
            console.log("[v0] Reached bottom, stopping at", newScroll);
            shouldContinue = false;
          }
        } else {
          newScroll = Math.max(currentScroll - scrollAmount, 0);
          if (newScroll <= 1) {
            console.log("[v0] Reached top, stopping at", newScroll);
            shouldContinue = false;
          }
        }

        container.scrollTop = newScroll;
        updateScrollState({ position: newScroll });

        if (shouldContinue) {
          animationFrameRef.current = requestAnimationFrame(animate);
        } else {
          console.log("[v0] Scroll animation complete for", slideId, "at position", newScroll);
        }
      };

      animationFrameRef.current = requestAnimationFrame(animate);
    }, initialDelay);

    return () => {
      clearTimeout(delayTimeout);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      // Save current position before unmount
      const container = containerRef.current;
      if (container) {
        console.log("[v0] Saving scroll position for", slideId, ":", container.scrollTop);
        updateScrollState({ position: container.scrollTop });
      }
      hasStartedRef.current = false;
      lastTimestampRef.current = undefined;
    };
  }, [enabled, speed, initialDelay, getScrollState, updateScrollState, slideId]);

  return {
    containerRef,
    registerItem, // Keep for backward compatibility
    scrollDirection: getScrollState().direction,
  };
}
