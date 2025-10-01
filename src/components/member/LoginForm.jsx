import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { memberService } from '../../services/memberService';
import LoadingSpinner from '../common/LoadingSpinner';

const LoginForm = ({ onSuccess, onSwitchToRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await login(formData);
      if (result.success) {
        onSuccess?.();
      } else {
        setError(result.error || '로그인에 실패했습니다.');
      }
    } catch (error) {
      setError(error.message || '로그인 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleFindId = async () => {
    const email = prompt('이메일을 입력하세요:');
    if (email) {
      try {
        await memberService.findId(email);
        alert('아이디가 이메일로 전송되었습니다.');
      } catch (error) {
        alert(error.message || '아이디 찾기에 실패했습니다.');
      }
    }
  };

  const handleFindPassword = async () => {
    const email = prompt('이메일을 입력하세요:');
    const userId = prompt('아이디를 입력하세요:');
    if (email && userId) {
      try {
        await memberService.findPassword(email, userId);
        alert('비밀번호 재설정 링크가 이메일로 전송되었습니다.');
      } catch (error) {
        alert(error.message || '비밀번호 찾기에 실패했습니다.');
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          이메일
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="input-field"
          placeholder="이메일을 입력하세요"
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          비밀번호
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          value={formData.password}
          onChange={handleChange}
          className="input-field"
          placeholder="비밀번호를 입력하세요"
        />
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div className="flex items-center justify-between">
        <label className="flex items-center">
          <input
            type="checkbox"
            name="rememberMe"
            checked={formData.rememberMe}
            onChange={handleChange}
            className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
          />
          <span className="ml-2 text-sm text-gray-700">로그인 상태 유지</span>
        </label>
        <button
          type="button"
          onClick={handleFindPassword}
          className="text-sm text-primary-600 hover:text-primary-500"
        >
          비밀번호 찾기
        </button>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? <LoadingSpinner size="sm" /> : '로그인'}
      </button>

      <div className="text-center">
        <button
          type="button"
          onClick={handleFindId}
          className="text-sm text-gray-600 hover:text-primary-600"
        >
          아이디 찾기
        </button>
        <span className="mx-2 text-gray-400">|</span>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="text-sm text-primary-600 hover:text-primary-500"
        >
          회원가입
        </button>
      </div>
    </form>
  );
};

export default LoginForm;
