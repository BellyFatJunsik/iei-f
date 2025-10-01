import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { noticeService } from '../../services/noticeService';
import LoadingSpinner from '../common/LoadingSpinner';

const NoticeList = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const fetchNotices = useCallback(async () => {
    try {
      setLoading(true);
      const filters = {
        search: searchQuery,
        category: selectedCategory,
        sort: sortBy
      };
      const response = await noticeService.getNotices(filters);
      setNotices(response.data || []);
    } catch (error) {
      console.error('공지사항 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    fetchNotices();
  }, [fetchNotices]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchNotices();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 검색 및 필터 */}
      <div className="card">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="공지사항 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field"
              />
            </div>
            <button type="submit" className="btn-primary">
              검색
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              <option value="">전체 카테고리</option>
              <option value="announcement">공지</option>
              <option value="update">업데이트</option>
              <option value="maintenance">점검</option>
              <option value="event">이벤트</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="newest">최신순</option>
              <option value="oldest">오래된순</option>
              <option value="views">조회순</option>
              <option value="important">중요순</option>
            </select>
          </div>
        </form>
      </div>

      {/* 공지사항 목록 */}
      <div className="space-y-4">
        {notices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>

      {notices.length === 0 && (
        <div className="card text-center py-12">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">공지사항이 없습니다</h3>
          <p className="text-gray-600">
            검색 조건에 맞는 공지사항이 없습니다.
          </p>
        </div>
      )}
    </div>
  );
};

// 공지사항 카드 컴포넌트
const NoticeCard = ({ notice }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleViewIncrement = async () => {
    try {
      await noticeService.incrementViewCount(notice.id);
    } catch (error) {
      console.error('조회수 증가 실패:', error);
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'announcement': return 'bg-blue-100 text-blue-800';
      case 'update': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800';
      case 'event': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryName = (category) => {
    switch (category) {
      case 'announcement': return '공지';
      case 'update': return '업데이트';
      case 'maintenance': return '점검';
      case 'event': return '이벤트';
      default: return '일반';
    }
  };

  return (
    <div className="card hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-3 mb-2">
            {notice.isImportant && (
              <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                중요
              </span>
            )}
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${getCategoryColor(notice.category)}`}>
              {getCategoryName(notice.category)}
            </span>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            <Link
              to={`/notice/${notice.id}`}
              onClick={handleViewIncrement}
              className="hover:text-primary-600 transition-colors"
            >
              {notice.title}
            </Link>
          </h3>

          <p className="text-gray-600 mb-3 line-clamp-2">
            {notice.summary || notice.content}
          </p>

          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center space-x-4">
              <span>{notice.author}</span>
              <span>{new Date(notice.createdAt).toLocaleDateString()}</span>
              <span>조회 {notice.viewCount || 0}</span>
            </div>
            
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              {isExpanded ? '접기' : '자세히 보기'}
            </button>
          </div>

          {isExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="prose max-w-none text-gray-700">
                <div dangerouslySetInnerHTML={{ __html: notice.content }} />
              </div>
              
              {notice.attachments && notice.attachments.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">첨부파일</h4>
                  <div className="space-y-2">
                    {notice.attachments.map((attachment, index) => (
                      <a
                        key={index}
                        href={attachment.url}
                        download={attachment.name}
                        className="flex items-center space-x-2 text-sm text-primary-600 hover:text-primary-700"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{attachment.name}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoticeList;
