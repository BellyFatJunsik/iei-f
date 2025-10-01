import React, { useState } from 'react';
import { memberService } from '../../services/memberService';
import LoadingSpinner from '../common/LoadingSpinner';

const TherapistRegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    licenseNumber: '',
    specialization: '',
    experience: '',
    hospital: '',
    introduction: ''
  });
  const [files, setFiles] = useState({
    profileImage: null,
    licenseImage: null
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleFileChange = (e) => {
    const { name, files: fileList } = e.target;
    setFiles(prev => ({
      ...prev,
      [name]: fileList[0] || null
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('비밀번호가 일치하지 않습니다.');
      setLoading(false);
      return;
    }

    try {
      const submitData = new FormData();
      
      // 기본 정보 추가
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });

      // 파일 추가
      if (files.profileImage) {
        submitData.append('profileImage', files.profileImage);
      }
      if (files.licenseImage) {
        submitData.append('licenseImage', files.licenseImage);
      }

      await memberService.registerTherapist(submitData);
      alert('물리치료사 등록이 완료되었습니다. 관리자 승인 후 서비스를 이용하실 수 있습니다.');
      onSuccess?.();
    } catch (error) {
      setError(error.message || '등록 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">물리치료사 등록</h3>
        <p className="text-blue-700 text-sm">
          물리치료사로 등록하시려면 자격증과 프로필 사진을 업로드해주세요. 
          관리자 승인 후 서비스를 이용하실 수 있습니다.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            이름 *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="input-field"
            placeholder="이름을 입력하세요"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            이메일 *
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
            비밀번호 *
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

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
            비밀번호 확인 *
          </label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            className="input-field"
            placeholder="비밀번호를 다시 입력하세요"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            전화번호 *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            className="input-field"
            placeholder="010-1234-5678"
          />
        </div>

        <div>
          <label htmlFor="licenseNumber" className="block text-sm font-medium text-gray-700 mb-1">
            자격증 번호 *
          </label>
          <input
            id="licenseNumber"
            name="licenseNumber"
            type="text"
            required
            value={formData.licenseNumber}
            onChange={handleChange}
            className="input-field"
            placeholder="자격증 번호를 입력하세요"
          />
        </div>

        <div>
          <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-1">
            전문 분야 *
          </label>
          <select
            id="specialization"
            name="specialization"
            required
            value={formData.specialization}
            onChange={handleChange}
            className="input-field"
          >
            <option value="">전문 분야를 선택하세요</option>
            <option value="orthopedic">정형외과</option>
            <option value="neurological">신경과</option>
            <option value="cardiopulmonary">심폐</option>
            <option value="pediatric">소아</option>
            <option value="geriatric">노인</option>
            <option value="sports">스포츠</option>
            <option value="other">기타</option>
          </select>
        </div>

        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
            경력 (년) *
          </label>
          <input
            id="experience"
            name="experience"
            type="number"
            min="0"
            required
            value={formData.experience}
            onChange={handleChange}
            className="input-field"
            placeholder="경력을 입력하세요"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="hospital" className="block text-sm font-medium text-gray-700 mb-1">
            소속 병원/클리닉
          </label>
          <input
            id="hospital"
            name="hospital"
            type="text"
            value={formData.hospital}
            onChange={handleChange}
            className="input-field"
            placeholder="소속 병원이나 클리닉을 입력하세요"
          />
        </div>

        <div className="md:col-span-2">
          <label htmlFor="introduction" className="block text-sm font-medium text-gray-700 mb-1">
            자기소개
          </label>
          <textarea
            id="introduction"
            name="introduction"
            rows={4}
            value={formData.introduction}
            onChange={handleChange}
            className="input-field"
            placeholder="자기소개를 입력하세요"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="profileImage" className="block text-sm font-medium text-gray-700 mb-1">
            프로필 사진
          </label>
          <input
            id="profileImage"
            name="profileImage"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
          />
        </div>

        <div>
          <label htmlFor="licenseImage" className="block text-sm font-medium text-gray-700 mb-1">
            자격증 이미지 *
          </label>
          <input
            id="licenseImage"
            name="licenseImage"
            type="file"
            accept="image/*"
            required
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
          />
          <p className="text-xs text-gray-500 mt-1">
            자격증 사진을 명확하게 촬영하여 업로드해주세요.
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? <LoadingSpinner size="sm" /> : '물리치료사 등록'}
      </button>
    </form>
  );
};

export default TherapistRegistrationForm;
