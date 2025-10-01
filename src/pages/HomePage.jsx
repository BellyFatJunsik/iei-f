import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { programService } from '../services/programService';
import { reviewService } from '../services/reviewService';
import { noticeService } from '../services/noticeService';
import LoadingSpinner from '../components/common/LoadingSpinner';

const HomePage = () => {
  const [featuredPrograms, setFeaturedPrograms] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [importantNotices, setImportantNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        // 백엔드 서버가 없을 경우를 대비해 더미 데이터 사용
        const [programsRes, reviewsRes, noticesRes] = await Promise.allSettled([
          programService.getRecommendedPrograms(),
          reviewService.getReviews({ limit: 5 }),
          noticeService.getImportantNotices()
        ]);

        // 성공한 응답만 처리
        if (programsRes.status === 'fulfilled') {
          setFeaturedPrograms(programsRes.value.data || []);
        } else {
          // 더미 데이터 설정
          setFeaturedPrograms([
            {
              id: 1,
              title: '기본 목 운동',
              description: '목과 어깨 근육을 이완시키는 기본 운동입니다.',
              duration: 15,
              difficulty: '초급',
              thumbnail: null
            },
            {
              id: 2,
              title: '허리 스트레칭',
              description: '허리 통증 완화를 위한 스트레칭 운동입니다.',
              duration: 20,
              difficulty: '초급',
              thumbnail: null
            }
          ]);
        }

        if (reviewsRes.status === 'fulfilled') {
          setRecentReviews(reviewsRes.value.data || []);
        } else {
          setRecentReviews([]);
        }

        if (noticesRes.status === 'fulfilled') {
          setImportantNotices(noticesRes.value.data || []);
        } else {
          setImportantNotices([]);
        }
      } catch (error) {
        console.error('홈 데이터 로딩 실패:', error);
        // 오류 발생 시에도 기본 데이터 설정
        setFeaturedPrograms([
          {
            id: 1,
            title: '기본 목 운동',
            description: '목과 어깨 근육을 이완시키는 기본 운동입니다.',
            duration: 15,
            difficulty: '초급',
            thumbnail: null
          }
        ]);
        setRecentReviews([]);
        setImportantNotices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI 기반 맞춤형<br />
              원격재활 플랫폼
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              언제 어디서나 전문적인 재활 치료를 받아보세요
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/register"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                지금 시작하기
              </Link>
              <Link
                to="/program"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
              >
                프로그램 둘러보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 주요 기능 섹션 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              주요 기능
            </h2>
            <p className="text-lg text-gray-600">
              전문적인 재활 치료를 위한 다양한 기능을 제공합니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">AI 운동 추천</h3>
              <p className="text-gray-600">
                개인 맞춤형 AI 분석을 통한 최적의 운동 루틴 추천
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">스마트 일정 관리</h3>
              <p className="text-gray-600">
                원격재활 및 방문 일정을 효율적으로 관리하고 추적
              </p>
            </div>

            <div className="card text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">전문가 상담</h3>
              <p className="text-gray-600">
                물리치료사와의 1:1 상담 및 실시간 피드백 제공
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 추천 프로그램 섹션 */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              추천 운동 프로그램
            </h2>
            <Link
              to="/program"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              전체 보기 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPrograms.slice(0, 6).map((program) => (
              <div key={program.id} className="card hover:shadow-lg transition-shadow">
                <div className="aspect-video bg-gray-200 rounded-lg mb-4">
                  {program.thumbnail ? (
                    <img
                      src={program.thumbnail}
                      alt={program.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold mb-2">{program.title}</h3>
                <p className="text-gray-600 text-sm mb-3">{program.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {program.duration}분 • {program.difficulty}
                  </span>
                  <Link
                    to={`/program/${program.id}`}
                    className="text-primary-600 hover:text-primary-700 font-medium text-sm"
                  >
                    자세히 보기
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 최근 후기 섹션 */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              사용자 후기
            </h2>
            <Link
              to="/review"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              전체 보기 →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentReviews.map((review) => (
              <div key={review.id} className="card">
                <div className="flex items-center mb-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="text-primary-600 font-medium">
                      {review.user?.name?.charAt(0) || 'U'}
                    </span>
                  </div>
                  <div className="ml-3">
                    <p className="font-medium">{review.user?.name || '익명'}</p>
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
                </div>
                <p className="text-gray-600 text-sm">{review.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 중요 공지사항 섹션 */}
      {importantNotices.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                중요 공지사항
              </h2>
              <Link
                to="/notice"
                className="text-primary-600 hover:text-primary-700 font-medium"
              >
                전체 보기 →
              </Link>
            </div>

            <div className="space-y-4">
              {importantNotices.map((notice) => (
                <div key={notice.id} className="card hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-3">
                        중요
                      </span>
                      <h3 className="text-lg font-medium">{notice.title}</h3>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(notice.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-600 mt-2">{notice.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default HomePage;
