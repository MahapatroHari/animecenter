'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import styles from './SearchBar.module.scss';

interface SearchBarProps {
  onLoadingChange?: (loading: boolean) => void;
}

export default function SearchBar({ onLoadingChange }: SearchBarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  
  const [isPending, startTransition] = useTransition();
  const currentQuery = searchParams.get('q') || '';
  const [inputValue, setInputValue] = useState(currentQuery);

  
  useEffect(() => {
    setInputValue(searchParams.get('q') || '');
  }, [searchParams]);

  
  useEffect(() => {
    if (onLoadingChange) {
      onLoadingChange(isPending);
    }
  }, [isPending, onLoadingChange]);

  
  useEffect(() => {
    if (inputValue === (searchParams.get('q') || '')) return;

    const delayDebounceFn = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      
      if (inputValue.trim()) {
        params.set('q', inputValue.trim());
      } else {
        params.delete('q');
      }

      
      startTransition(() => {
        router.push(`/?${params.toString()}`);
      });
    }, 1000); // Your solid 1-second delay execution choice

    return () => clearTimeout(delayDebounceFn);
  }, [inputValue, router, searchParams]);

  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        placeholder="SEARCH"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  );
}