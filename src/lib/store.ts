"use client";
export function getDailyCount():number{if(typeof window==="undefined")return 0;return parseInt(localStorage.getItem(`fj_${new Date().toDateString()}`)||"0")}
export function incrementDaily(){if(typeof window==="undefined")return;localStorage.setItem(`fj_${new Date().toDateString()}`,String(getDailyCount()+1))}
