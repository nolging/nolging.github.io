// 상점/인벤토리 공용: 아이템 카테고리 분류 + 썸네일 배경색(시안 파스텔)

export const CAT = { special: '스페셜', feature: '기능 강화', avatar: '프로필 꾸미기', theme: '테마', etc: '기타' }
export const CAT_ORDER = ['special', 'feature', 'avatar', 'theme', 'etc']

export function catOf(id, category) {
  if (category && CAT[category]) return category   // 관리자 지정 카테고리 우선
  if (id === 'couple-ring' || id === 'friend-ring' || id === 'wish') return 'special'
  if (String(id).startsWith('deco-')) return 'avatar'
  if (String(id).startsWith('theme-')) return 'theme'
  if (id === 'nyangpito' || id === 'donation') return 'etc'
  return 'feature'
}

// 프로필 꾸미기(avatar) 유형 표시 순서 — 상점 필터 칩 순서와 동일
export const DECO_SLOT_ORDER = ['머리', '얼굴', '안경', '테두리', '효과']

// id 별 썸네일 배경(파스텔). 없으면 기본값(프리미엄=어두운 톤).
const IMG_BG = {
  'couple-ring': '#fde8ee', 'friend-ring': '#e6eefd', 'wish': '#fff0d6', 'link': '#fde8ee',
  'nyangpito': '#eaf4ec', 'donation': '#fdf0dd', 'cassette': '#fbf1d3', 'video': '#fde8ee', 'bluray': '#e6eefd',
  'eraser': '#e8f4ec', 'telescope': '#eeebfe', 'rereview': '#fff6d6', 'ledboard': '#332c52', 'waterbomb': '#e3f1fb',
  'polaroid-film': '#fdf1e6',
  'sticker-grape': '#332c52', 'sticker-apple': '#332c52',
  'name-tag': '#332c52', 'time-machine': '#332c52',
  'secret-board': '#f4ece0', 'megaphone': '#fdeceb',
  'deco-sprout': '#eaf6ee', 'deco-jaguar': '#ecebf0', 'deco-wolf': '#eceef3', 'deco-blush': '#fdeef2',
  'deco-anger': '#fdecec', 'deco-pixel-shades': '#ecedf1', 'deco-alien-shades': '#e8f6ec',
  'deco-bandage': '#fdeee6', 'deco-gum': '#fdeaf1',
  // 꾸미기 테마: 실제 적용 시 배경과 동일한 그라데이션으로 썸네일 배경 지정
  'theme-heart': 'linear-gradient(180deg, #fffbfd 0%, #fff4f8 55%, #ffedf3 100%)',
  'theme-bubble': 'linear-gradient(165deg, #d6eef8 0%, #dfe4fb 52%, #ece0fb 100%)',
  'theme-firework': 'linear-gradient(150deg, #100e18 0%, #14111f 55%, #2e2049 76%, #5e3350 91%, #9c5638 100%)',
  'theme-waterpark': 'linear-gradient(150deg, #7fdaf0 0%, #38b6de 55%, #1f95c4 100%)',
  'theme-star': 'linear-gradient(160deg, #131230 0%, #201e4a 40%, #4b4793 70%, #8985d6 100%)',
  'theme-snow': 'linear-gradient(180deg, #b2c8e6 0%, #cfdff2 50%, #e2ecf8 100%)',
}
export const imgBgOf = (id, premium) => IMG_BG[id] || (premium ? '#2f2a49' : '#f3f2f7')

// 업로드한 SVG(문자열)를 <img src> 데이터 URI 로. <img> 컨텍스트라 스크립트는 실행 안 됨(안전).
export const svgDataUri = (svg) => svg ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}` : null
// 업로드 SVG 정리: 선언부·스크립트·이벤트 핸들러 제거(방어)
export const cleanSvg = (s) => (s || '')
  .replace(/<\?xml[^>]*\?>/gi, '')
  .replace(/<!DOCTYPE[^>]*>/gi, '')
  .replace(/<script[\s\S]*?<\/script>/gi, '')
  .replace(/\son\w+\s*=\s*"[^"]*"/gi, '')
  .replace(/\son\w+\s*=\s*'[^']*'/gi, '')
  .trim()

// iOS 여부(아이패드 포함). 카세트 아이템의 이름/아이콘을 플랫폼별로 다르게 노출하기 위함.
export const IS_IOS = typeof navigator !== 'undefined' && (
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
)

// 카세트 테이프: iOS → "콩나물 한 가닥"(에어팟 아이콘), 그 외 → "콩 한 쪽"(버즈 아이콘).
// 기능(음악 링크)은 동일. id 는 'cassette' 그대로 유지하고 표시만 바꾼다.
export function itemImgId(id) {
  if (id === 'cassette') return IS_IOS ? 'airpods' : 'buds'
  if (id === 'waterbomb') return 'water-bomb' // 파일명(water-bomb.svg) ↔ 아이템 id(waterbomb)
  return id
}
// 카세트(이어폰) 아이템의 뷰어 플랫폼별 표시명. iOS=콩나물 한 가닥, 그 외=콩 한 쪽.
export const CASSETTE_NAME = IS_IOS ? '콩나물 한 가닥' : '콩 한 쪽'
export function itemName(id, fallback) {
  if (id === 'cassette') return CASSETTE_NAME
  return fallback
}
// 자유 텍스트(츄르 내역 사유, 선물 쪽지 본문 등)에 들어 있는 카세트 아이템 저장명
// ("이어폰" 또는 "카세트 테이프")을 뷰어 플랫폼 표시명으로 치환. 이름은 항상 보는 사람 기준.
export function resolveItemText(text) {
  return text == null ? text : String(text).replace(/카세트 테이프|이어폰/g, CASSETTE_NAME)
}
