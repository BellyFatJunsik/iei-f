import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 회사 정보 */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">IEI</span>
              </div>
              <span className="ml-2 text-xl font-semibold">
                원격재활 플랫폼
              </span>
            </div>
            <p className="text-gray-400 mb-4">
              AI 기반 맞춤형 원격재활 서비스를 통해 언제 어디서나 건강한 생활을 시작하세요.
            </p>
            <div className="text-sm text-gray-400">
              <p>대표: 이우성</p>
              <p>사업자등록번호: 123-45-67890</p>
              <p>주소: 서울특별시 강남구 테헤란로 123</p>
            </div>
          </div>

          {/* 서비스 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">서비스</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/program" className="text-gray-400 hover:text-white transition-colors">
                  운동 프로그램
                </Link>
              </li>
              <li>
                <Link to="/calendar" className="text-gray-400 hover:text-white transition-colors">
                  일정 관리
                </Link>
              </li>
              <li>
                <Link to="/review" className="text-gray-400 hover:text-white transition-colors">
                  후기
                </Link>
              </li>
              <li>
                <Link to="/notice" className="text-gray-400 hover:text-white transition-colors">
                  공지사항
                </Link>
              </li>
            </ul>
          </div>

          {/* 고객지원 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">고객지원</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/notice" className="text-gray-400 hover:text-white transition-colors">
                  공지사항
                </Link>
              </li>
              <li>
                <a href="mailto:support@iei.com" className="text-gray-400 hover:text-white transition-colors">
                  문의하기
                </a>
              </li>
              <li>
                <a href="tel:02-1234-5678" className="text-gray-400 hover:text-white transition-colors">
                  02-1234-5678
                </a>
              </li>
              <li>
                <span className="text-gray-400">
                  평일 09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 IEI 원격재활 플랫폼. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="text-gray-400 hover:text-white transition-colors text-sm">
                개인정보처리방침
              </button>
              <button className="text-gray-400 hover:text-white transition-colors text-sm">
                이용약관
              </button>
              <button className="text-gray-400 hover:text-white transition-colors text-sm">
                사업자정보확인
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
