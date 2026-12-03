// 빼꼼 고양이 (눈 깜빡임). 마이페이지 츄르 카드 / 커플 그룹 카드 등에서 재사용.
// sparkle='heart' 면 눈 반짝임을 작은 하트로. snow 면 정수리·귀 끝에 눈이 소복이 쌓인 모습(첫눈 테마).
export default function PeekCat({ className = '', width = 96, sparkle = 'dot', snow = false }) {
  const spark = (x, y) => sparkle === 'heart'
    ? <path d="M12 21s-7-4.35-9.5-8.5C1 9 3 5.5 6.5 5.5c2 0 4 1.6 5.5 3 1.5-1.4 3.5-3 5.5-3C21 5.5 23 9 21.5 12.5 19 16.65 12 21 12 21z"
        fill="#fff" transform={`translate(${x - 2.4} ${y - 2.6}) scale(.2)`} />
    : <circle cx={x} cy={y} r="1.3" fill="#fff" />
  return (
    <svg className={className} width={width} viewBox="0 0 64 34" aria-hidden="true">
      <path d="M8 27 L11.3 10 Q11.5 5.5 16 7.8 L30 17 Z" fill="#191722" />
      <path d="M56 27 L52.7 10 Q52.5 5.5 48 7.8 L34 17 Z" fill="#191722" />
      <path d="M6 34 A26 22 0 0 1 58 34 Z" fill="#191722" />
      <g className="login-cat-eye" style={{ transformOrigin: '23px 26px' }}>
        <circle cx="23" cy="26" r="6.5" fill="#ffd43b" /><circle cx="23.6" cy="26.6" r="4.6" fill="#191722" />{spark(20.6, 23.8)}
      </g>
      <g className="login-cat-eye" style={{ transformOrigin: '41px 26px' }}>
        <circle cx="41" cy="26" r="6.5" fill="#ffd43b" /><circle cx="41.6" cy="26.6" r="4.6" fill="#191722" />{spark(38.6, 23.8)}
      </g>
      {snow && (
        <g>
          {/* 정수리: 머리 윤곽을 덮고 위로 봉긋한 덩어리 세 개로 소복이 쌓인 눈 + 아래로 살짝 흘러내린 자국 */}
          <defs>
            <linearGradient id="peekCatSnow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="55%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e1e9f4" />
            </linearGradient>
          </defs>
          <path d="M16.6 16.8 C16.2 13.6 18.8 11.4 22 10.6 C22.8 8.8 25 8 27 8.6 C28 6.8 30.4 6 32.4 6.4 C34.6 6.6 36.2 7.6 36.8 8.8 C39 8.2 41.4 9 42.2 10.6 C45.2 11.2 47.8 13.6 47.4 16.8 C46.6 17.3 45.6 16.9 44.8 16.3 C44.4 18 43.2 18.4 42.6 17.2 C42.1 16.2 41.3 15.3 40 14.9 C38.4 14.4 37 14.2 35.9 14.1 C35.7 15.8 34.4 16.2 33.9 14.6 C33.2 13.6 31.4 13.5 29.6 13.8 C27.6 14.1 26 14.5 24.8 15.1 C24.6 16.9 23.1 17.2 22.9 15.9 C21 16.3 19.6 16.8 18.6 17.4 C17.8 17.6 17 17.4 16.6 16.8 Z" fill="url(#peekCatSnow)" />
          {/* 귀 끝 */}
          <ellipse cx="13" cy="7.5" rx="3.1" ry="1.9" transform="rotate(28 13 7.5)" fill="#ffffff" />
          <ellipse cx="51" cy="7.5" rx="3.1" ry="1.9" transform="rotate(-28 51 7.5)" fill="#ffffff" />
        </g>
      )}
    </svg>
  )
}
