import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Tailwind CSS 클래스를 조건부로 결합하는 유틸리티 함수
 * @param {...any} inputs - 클래스명들
 * @returns {string} 결합된 클래스명
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
