// 첫눈 테마: 눈송이가 위에서 아래로 천천히 내리며 좌우로 살랑이는 오버레이.
// 부모는 position:relative + overflow:hidden 이어야 함(카드/미리보기). 그룹 상세는
// className="gd-snow-over" 로 화면 고정 오버레이. ThemeBubbles 와 동일 패턴.
// 낙하(.ts-flake: top 이동)와 흔들림(.ts-sway: 좌우 이동)을 서로 다른 주기의 요소로 나눠
// 경로가 매번 조금씩 달라 보이게 했다. 대부분은 부드러운 동그란 눈(dot), 일부만 결정 모양(crystal).
// l=가로 위치(%) · s=크기(px) · d=delay(음수=마운트 시 이미 내리는 중) · dur=낙하 시간(s)
// sw=좌우 흔들림 폭(px) · sd=흔들림 주기(s) · o=불투명도
const FLAKES = [
  { l: 4,  s: 5,  d: -2.0, dur: 9.0,  sw: 10, sd: 3.2, o: 0.9 },
  { l: 11, s: 12, d: -6.5, dur: 11.5, sw: 14, sd: 4.1, o: 0.95, crystal: true },
  { l: 18, s: 4,  d: -4.2, dur: 8.2,  sw: 8,  sd: 2.8, o: 0.8 },
  { l: 26, s: 7,  d: -0.6, dur: 10.0, sw: 12, sd: 3.6, o: 0.95 },
  { l: 33, s: 3,  d: -7.4, dur: 7.6,  sw: 6,  sd: 2.5, o: 0.7 },
  { l: 40, s: 10, d: -3.1, dur: 12.0, sw: 16, sd: 4.4, o: 0.9, crystal: true },
  { l: 47, s: 5,  d: -8.8, dur: 9.4,  sw: 9,  sd: 3.0, o: 0.85 },
  { l: 54, s: 6,  d: -1.5, dur: 10.6, sw: 11, sd: 3.8, o: 0.9 },
  { l: 61, s: 4,  d: -5.6, dur: 8.0,  sw: 7,  sd: 2.6, o: 0.75 },
  { l: 68, s: 13, d: -9.6, dur: 12.8, sw: 15, sd: 4.6, o: 0.95, crystal: true },
  { l: 74, s: 5,  d: -3.8, dur: 9.2,  sw: 10, sd: 3.3, o: 0.85 },
  { l: 81, s: 7,  d: -7.0, dur: 10.4, sw: 12, sd: 3.7, o: 0.95 },
  { l: 88, s: 3,  d: -0.2, dur: 7.8,  sw: 6,  sd: 2.4, o: 0.7 },
  { l: 94, s: 9,  d: -4.9, dur: 11.2, sw: 13, sd: 4.0, o: 0.9, crystal: true },
  { l: 8,  s: 6,  d: -10.2, dur: 10.8, sw: 11, sd: 3.5, o: 0.85 },
  { l: 36, s: 4,  d: -11.0, dur: 8.6, sw: 8,  sd: 2.9, o: 0.8 },
  { l: 58, s: 11, d: -12.4, dur: 13.2, sw: 14, sd: 4.3, o: 0.9, crystal: true },
  { l: 85, s: 5,  d: -9.0,  dur: 9.8, sw: 9,  sd: 3.1, o: 0.85 },
]

// 육각 눈 결정: 가지 6개 + 가지마다 작은 곁가지. 아래에 옅은 푸른 선을 한 번 더 깔아
// 밝은 배경에서도 흰 결정의 윤곽이 보이게 했다.
const ARM = 'M0 0 L0 -8.6 M0 -4.6 L-2.4 -6.6 M0 -4.6 L2.4 -6.6'
function Crystal() {
  return (
    <svg className="ts-crystal" viewBox="-10 -10 20 20" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d={ARM} stroke="#8fa9d0" strokeOpacity="0.55" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d={ARM} stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </g>
      ))}
    </svg>
  )
}

// 긴 화면(그룹 상세)은 같은 개수면 듬성듬성해 보여서, dense 면 가로 위치·박자를 어긋나게
// 옮긴 사본을 한 벌 더 섞어 눈송이를 두 배로 내린다.
const DENSE = [...FLAKES, ...FLAKES.map((f) => ({ ...f, l: (f.l + 5) % 100, d: f.d - f.dur / 2, sd: f.sd * 1.15 }))]
const SIZE = 1.3 // 데이터의 크기(px)에 곱하는 배율

export default function ThemeSnow({ durScale = 1, className = '', dense = false }) {
  return (
    <div className={`theme-snow${className ? ` ${className}` : ''}`} aria-hidden="true">
      {(dense ? DENSE : FLAKES).map((f, i) => (
        <span key={i} className="ts-flake"
          style={{
            left: `${f.l}%`, width: f.s * SIZE, height: f.s * SIZE,
            '--dur': `${f.dur * durScale}s`, '--delay': `${f.d * durScale}s`,
          }}>
          <span className="ts-sway" style={{ '--sw': `${f.sw}px`, '--sd': `${f.sd}s`, opacity: f.o }}>
            {f.crystal ? <Crystal /> : <span className="ts-dot" />}
          </span>
        </span>
      ))}
    </div>
  )
}
