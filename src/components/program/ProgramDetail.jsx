import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { programService } from '../../services/programService';
import LoadingSpinner from '../common/LoadingSpinner';

const ProgramDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [program, setProgram] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const fetchProgramData = useCallback(async () => {
    try {
      const [programRes, progressRes] = await Promise.all([
        programService.getProgramDetail(id),
        programService.getProgramProgress(id)
      ]);
      setProgram(programRes.data);
      setProgress(progressRes.data);
      setIsFavorite(programRes.data.isFavorite || false);
    } catch (error) {
      console.error('프로그램 데이터 로딩 실패:', error);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchProgramData();
  }, [fetchProgramData]);

  const handleToggleFavorite = async () => {
    try {
      await programService.toggleFavorite(id);
      setIsFavorite(!isFavorite);
    } catch (error) {
      console.error('즐겨찾기 토글 실패:', error);
    }
  };

  const handleStartProgram = () => {
    setIsPlaying(true);
    // 실제 구현에서는 영상 플레이어를 시작
  };

  const handleCompleteProgram = async () => {
    try {
      await programService.updateProgramProgress(id, {
        completed: true,
        completedAt: new Date().toISOString()
      });
      alert('프로그램을 완료했습니다!');
      fetchProgramData();
    } catch (error) {
      console.error('프로그램 완료 처리 실패:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">프로그램을 찾을 수 없습니다</h2>
        <button
          onClick={() => navigate('/program')}
          className="btn-primary"
        >
          프로그램 목록으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 메인 콘텐츠 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 영상 플레이어 */}
          <div className="card">
            <div className="aspect-video bg-gray-900 rounded-lg relative">
              {program.videoUrl ? (
                <video
                  controls
                  className="w-full h-full rounded-lg"
                  poster={program.thumbnail}
                >
                  <source src={program.videoUrl} type="video/mp4" />
                  브라우저가 비디오를 지원하지 않습니다.
                </video>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <div className="text-center">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <p>영상이 준비 중입니다</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <h1 className="text-2xl font-bold">{program.title}</h1>
              <button
                onClick={handleToggleFavorite}
                className={`p-2 rounded-full ${
                  isFavorite ? 'text-red-500 bg-red-50' : 'text-gray-400 bg-gray-50'
                }`}
              >
                <svg className="w-6 h-6" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* 프로그램 정보 */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">프로그램 정보</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary-600">{program.duration}</div>
                <div className="text-sm text-gray-600">분</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{program.difficulty}</div>
                <div className="text-sm text-gray-600">난이도</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{program.category}</div>
                <div className="text-sm text-gray-600">카테고리</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{program.rating || 0}</div>
                <div className="text-sm text-gray-600">평점</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">설명</h3>
                <p className="text-gray-700">{program.description}</p>
              </div>

              {program.instructions && (
                <div>
                  <h3 className="font-medium mb-2">운동 방법</h3>
                  <div className="prose max-w-none">
                    <div dangerouslySetInnerHTML={{ __html: program.instructions }} />
                  </div>
                </div>
              )}

              {program.equipment && (
                <div>
                  <h3 className="font-medium mb-2">필요한 장비</h3>
                  <div className="flex flex-wrap gap-2">
                    {program.equipment.map((item, index) => (
                      <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 진행률 */}
          {progress && (
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">진행률</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">전체 진행률</span>
                  <span className="text-sm text-gray-600">{progress.overallProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progress.overallProgress}%` }}
                  ></div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">완료한 세션:</span>
                    <span className="ml-2 font-medium">{progress.completedSessions}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">총 세션:</span>
                    <span className="ml-2 font-medium">{progress.totalSessions}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 사이드바 */}
        <div className="space-y-6">
          {/* 액션 버튼 */}
          <div className="card">
            <div className="space-y-3">
              <button
                onClick={handleStartProgram}
                className="w-full btn-primary"
              >
                {isPlaying ? '일시정지' : '시작하기'}
              </button>
              
              {isPlaying && (
                <button
                  onClick={handleCompleteProgram}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                >
                  완료하기
                </button>
              )}

              <button className="w-full btn-secondary">
                일정에 추가
              </button>
            </div>
          </div>

          {/* AI 추천 */}
          <div className="card">
            <h3 className="font-semibold mb-3">AI 추천 프로그램</h3>
            <div className="space-y-3">
              {program.recommendedPrograms?.map((recProgram) => (
                <div key={recProgram.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{recProgram.title}</p>
                    <p className="text-xs text-gray-500">{recProgram.duration}분</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 통계 */}
          <div className="card">
            <h3 className="font-semibold mb-3">통계</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">조회수:</span>
                <span className="font-medium">{program.viewCount || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">완료자 수:</span>
                <span className="font-medium">{program.completionCount || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">평균 완료율:</span>
                <span className="font-medium">{program.averageCompletionRate || 0}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetail;
