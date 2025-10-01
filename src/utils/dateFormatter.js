/**
 * 날짜 포맷팅 유틸리티
 */

/**
 * 날짜를 한국 형식으로 포맷팅
 * @param {Date|string} date - 포맷팅할 날짜
 * @param {string} format - 포맷 타입 ('date', 'datetime', 'time')
 * @returns {string} 포맷팅된 날짜 문자열
 */
export function formatDate(date, format = 'date') {
  if (!date) return '';

  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');

  switch (format) {
    case 'date':
      return `${year}-${month}-${day}`;
    case 'datetime':
      return `${year}-${month}-${day} ${hours}:${minutes}`;
    case 'time':
      return `${hours}:${minutes}`;
    case 'full':
      return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
    default:
      return `${year}-${month}-${day}`;
  }
}

/**
 * 상대적 시간 표시 (예: "2시간 전", "3일 전")
 * @param {Date|string} date - 기준 날짜
 * @returns {string} 상대적 시간 문자열
 */
export function getRelativeTime(date) {
  if (!date) return '';

  const now = new Date();
  const target = new Date(date);
  const diffInSeconds = Math.floor((now - target) / 1000);

  if (diffInSeconds < 60) {
    return '방금 전';
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return `${minutes}분 전`;
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return `${hours}시간 전`;
  } else if (diffInSeconds < 2592000) {
    const days = Math.floor(diffInSeconds / 86400);
    return `${days}일 전`;
  } else {
    return formatDate(date, 'date');
  }
}

/**
 * 요일을 한국어로 반환
 * @param {Date|string} date - 날짜
 * @returns {string} 한국어 요일
 */
export function getKoreanDayOfWeek(date) {
  if (!date) return '';

  const d = new Date(date);
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[d.getDay()];
}
