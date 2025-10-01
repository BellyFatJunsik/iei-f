import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { reviewService } from '../../services/reviewService';
import LoadingSpinner from '../common/LoadingSpinner';

const ReviewList = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true);
      const filters = {
        search: searchQuery,
        rating: selectedRating,
        sort: sortBy
      };
      const response = await reviewService.getReviews(filters);
      setReviews(response.data || []);
    } catch (error) {
      console.error('후기 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedRating, sortBy]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchReviews();
  };

  const handleToggleLike = async (reviewId) => {
    try {
      await reviewService.toggleLike(reviewId);
      // 목록 새로고침
      fetchReviews();
    } catch (error) {
      console.error('좋아요 토글 실패:', error);
    }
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
                placeholder="후기 검색..."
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
              value={selectedRating}
              onChange={(e) => setSelectedRating(e.target.value)}
              className="input-field"
            >
              <option value="">전체 평점</option>
              <option value="5">5점</option>
              <option value="4">4점</option>
              <option value="3">3점</option>
              <option value="2">2점</option>
              <option value="1">1점</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="newest">최신순</option>
              <option value="oldest">오래된순</option>
              <option value="rating">평점순</option>
              <option value="helpful">도움순</option>
            </select>
          </div>
        </form>
      </div>

      {/* 후기 목록 */}
      <div className="space-y-4">
        {reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            onToggleLike={handleToggleLike}
          />
        ))}
      </div>

      {reviews.length === 0 && (
        <div className="card text-center py-12">
          <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">후기가 없습니다</h3>
          <p className="text-gray-600">
            검색 조건에 맞는 후기가 없습니다.
          </p>
        </div>
      )}
    </div>
  );
};

// 후기 카드 컴포넌트
const ReviewCard = ({ review, onToggleLike }) => {
  const [isLiked, setIsLiked] = useState(review.isLiked || false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  const fetchComments = useCallback(async () => {
    try {
      const response = await reviewService.getReviewComments(review.id);
      setComments(response.data || []);
    } catch (error) {
      console.error('댓글 로딩 실패:', error);
    }
  }, [review.id]);

  useEffect(() => {
    if (showComments) {
      fetchComments();
    }
  }, [showComments, fetchComments]);

  const handleToggleLike = () => {
    setIsLiked(!isLiked);
    onToggleLike(review.id);
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      await reviewService.createComment(review.id, { content: newComment });
      setNewComment('');
      fetchComments();
    } catch (error) {
      console.error('댓글 작성 실패:', error);
    }
  };

  return (
    <div className="card">
      <div className="flex items-start space-x-4">
        {/* 사용자 아바타 */}
        <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-primary-600 font-medium">
            {review.user?.name?.charAt(0) || 'U'}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          {/* 사용자 정보 및 평점 */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">{review.user?.name || '익명'}</h3>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating ? 'text-yellow-400' : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <span className="text-sm text-gray-500">
              {new Date(review.createdAt).toLocaleDateString()}
            </span>
          </div>

          {/* 프로그램 정보 */}
          {review.program && (
            <div className="mb-3">
              <Link
                to={`/program/${review.program.id}`}
                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
              >
                {review.program.title}
              </Link>
            </div>
          )}

          {/* 후기 내용 */}
          <p className="text-gray-700 mb-4 whitespace-pre-wrap">{review.content}</p>

          {/* 이미지 */}
          {review.images && review.images.length > 0 && (
            <div className="mb-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {review.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`후기 이미지 ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 액션 버튼들 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={handleToggleLike}
                className={`flex items-center space-x-1 text-sm ${
                  isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                }`}
              >
                <svg
                  className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                <span>{review.likeCount || 0}</span>
              </button>

              <button
                onClick={() => setShowComments(!showComments)}
                className="flex items-center space-x-1 text-sm text-gray-500 hover:text-gray-700"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span>{review.commentCount || 0}</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              <button className="text-sm text-gray-500 hover:text-gray-700">
                신고
              </button>
            </div>
          </div>

          {/* 댓글 섹션 */}
          {showComments && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="space-y-3 mb-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-600">
                        {comment.user?.name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{comment.user?.name || '익명'}</span>
                        <span className="text-xs text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddComment} className="flex space-x-2">
                <input
                  type="text"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="댓글을 작성하세요..."
                  className="flex-1 input-field text-sm"
                />
                <button
                  type="submit"
                  className="btn-primary text-sm px-4"
                >
                  작성
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReviewList;
