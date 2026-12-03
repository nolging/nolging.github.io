// 빼꼼 고양이 (눈 깜빡임). 마이페이지 츄르 카드 / 커플 그룹 카드 등에서 재사용.
// sparkle='heart' 면 눈 반짝임을 작은 하트로. snow 면 정수리에 눈이 봉긋하게 쌓인 모습(첫눈 테마).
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
        // 정수리 가운데에 봉긋하게 얹힌 눈 한 덩이. 아랫면은 머리 곡선을 따라 머리에 살짝 묻힌다.
        <path d="M22.2 14.6 C21 13.6 21.4 11 23.4 9.8 C25.6 8.2 28.6 7.2 32 7.2 C35.4 7.2 38.4 8.2 40.6 9.8 C42.6 11 43 13.6 41.8 14.6 C38.8 13.6 35.4 13.2 32 13.2 C28.6 13.2 25.2 13.6 22.2 14.6 Z" fill="#ffffff" />
      )}
    </svg>
  )
}
