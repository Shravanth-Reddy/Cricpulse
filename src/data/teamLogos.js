/**
 * teamLogos.js
 * Central logo registry for all cricket teams and leagues.
 * Uses direct ESM imports so Vite resolves and bundles assets robustly with full hot-reloading support.
 */

// ─── IPL Direct Imports ───────────────────────────────────────────────────────
import logo_mi from '../assets/logos/mi.png';
import logo_csk from '../assets/logos/csk.png';
import logo_rcb from '../assets/logos/rcb.png';
import logo_kkr from '../assets/logos/kkr.png';
import logo_rr from '../assets/logos/rr.png';
import logo_srh from '../assets/logos/srh.png';
import logo_dc from '../assets/logos/dc.png';
import logo_pbks from '../assets/logos/pbks.png';
import logo_gt from '../assets/logos/gt.png';
import logo_lsg from '../assets/logos/lsg.png';

// ─── International Direct Imports ─────────────────────────────────────────────
import logo_ind from '../assets/logos/ind.png';
import logo_aus from '../assets/logos/aus.png';
import logo_eng from '../assets/logos/eng.png';
import logo_pak from '../assets/logos/pak.png';
import logo_nz from '../assets/logos/nz.png';
import logo_sa from '../assets/logos/sa.png';
import logo_wi from '../assets/logos/wi.png';
import logo_sl from '../assets/logos/sl.png';
import logo_ban from '../assets/logos/ban.png';
import logo_afg from '../assets/logos/afg.png';

// ─── BBL Direct Imports ───────────────────────────────────────────────────────
import logo_sco from '../assets/logos/sco.png';
import logo_six from '../assets/logos/six.png';
import logo_sta from '../assets/logos/sta.png';
import logo_ren from '../assets/logos/ren.png';
import logo_hea from '../assets/logos/hea.png';
import logo_str from '../assets/logos/str.png';
import logo_hur from '../assets/logos/hur.png';
import logo_thu from '../assets/logos/thu.png';

// ─── PSL Direct Imports ───────────────────────────────────────────────────────
import logo_kk from '../assets/logos/kk.png';
import logo_lq from '../assets/logos/lq.png';
import logo_ms from '../assets/logos/ms.png';
import logo_pz from '../assets/logos/pz.png';
import logo_iu from '../assets/logos/iu.png';
import logo_qg from '../assets/logos/qg.png';

// ─── CPL Direct Imports ───────────────────────────────────────────────────────
import logo_tkr from '../assets/logos/tkr.png';
import logo_jt from '../assets/logos/jt.png';
import logo_br from '../assets/logos/br.png';
import logo_ghr from '../assets/logos/ghr.png';
import logo_skw from '../assets/logos/skw.png';
import logo_slk from '../assets/logos/slk.png';

// ─── Leagues Direct Imports ───────────────────────────────────────────────────
import logo_league_ipl from '../assets/logos/league_ipl.png';
import logo_league_icc from '../assets/logos/league_icc.png';
import logo_league_bbl from '../assets/logos/league_bbl.png';
import logo_league_psl from '../assets/logos/league_psl.png';
import logo_league_cpl from '../assets/logos/league_cpl.png';

// ─── IPL Team Logos Map ──────────────────────────────────────────────────────
const IPL_LOGOS = {
  MI:   logo_mi,
  CSK:  logo_csk,
  RCB:  logo_rcb,
  KKR:  logo_kkr,
  RR:   logo_rr,
  SRH:  logo_srh,
  DC:   logo_dc,
  PBKS: logo_pbks,
  GT:   logo_gt,
  LSG:  logo_lsg,
};

// ─── International Team Logos Map ────────────────────────────────────────────
const INTERNATIONAL_LOGOS = {
  IND: logo_ind,
  AUS: logo_aus,
  ENG: logo_eng,
  PAK: logo_pak,
  NZ:  logo_nz,
  SA:  logo_sa,
  WI:  logo_wi,
  SL:  logo_sl,
  BAN: logo_ban,
  AFG: logo_afg,
};

// ─── BBL Team Logos Map ──────────────────────────────────────────────────────
const BBL_LOGOS = {
  SCO: logo_sco,
  SIX: logo_six,
  STA: logo_sta,
  REN: logo_ren,
  HEA: logo_hea,
  STR: logo_str,
  HUR: logo_hur,
  THU: logo_thu,
};

// ─── PSL Team Logos Map ──────────────────────────────────────────────────────
const PSL_LOGOS = {
  KK:  logo_kk,
  LQ:  logo_lq,
  MS:  logo_ms,
  PZ:  logo_pz,
  IU:  logo_iu,
  QG:  logo_qg,
};

// ─── CPL Team Logos Map ──────────────────────────────────────────────────────
const CPL_LOGOS = {
  TKR: logo_tkr,
  JT:  logo_jt,
  BR:  logo_br,
  GHR: logo_ghr,
  SKW: logo_skw,
  SLK: logo_slk,
};

// ─── League / Tournament Logos Map ───────────────────────────────────────────
export const LEAGUE_LOGOS = {
  ipl: logo_league_ipl,
  icc: logo_league_icc,
  bbl: logo_league_bbl,
  psl: logo_league_psl,
  cpl: logo_league_cpl,
};

// ─── Unified lookup map ──────────────────────────────────────────────────────
const ALL_LOGOS = {
  ...IPL_LOGOS,
  ...INTERNATIONAL_LOGOS,
  ...BBL_LOGOS,
  ...PSL_LOGOS,
  ...CPL_LOGOS,
};

// ─── Team Emojis / Flags Fallback Map ─────────────────────────────────────────
export const TEAM_FLAGS = {
  // IPL
  MI:   '💙',
  CSK:  '💛',
  RCB:  '❤️',
  KKR:  '💜',
  RR:   '🌸',
  SRH:  '🧡',
  DC:   '🔵',
  PBKS: '♥️',
  GT:   '💎',
  LSG:  '🩵',

  // International
  IND:  '🇮🇳',
  AUS:  '🇦🇺',
  ENG:  '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
  PAK:  '🇵🇰',
  NZ:   '🇳🇿',
  SA:   '🇿🇦',
  WI:   '🌴',
  SL:   '🇱🇰',
  BAN:  '🇧🇩',
  AFG:  '🇦🇫',

  // BBL
  SCO:  '🔥',
  SIX:  '🩷',
  STA:  '⭐',
  REN:  '⚡',
  HEA:  '🔆',
  STR:  '💙',
  HUR:  '🌀',
  THU:  '🌩️',

  // PSL
  KK:   '🔵',
  LQ:   '❤️',
  MS:   '💜',
  PZ:   '🟡',
  IU:   '🩵',
  QG:   '🟤',

  // CPL
  TKR:  '🔴',
  JT:   '💛',
  BR:   '💙',
  GHR:  '💚',
  SKW:  '🌴',
  SLK:  '👑',
};

/**
 * Get the logo URL for a team by its short code.
 * Falls back to null if not found.
 * @param {string} shortCode - e.g. 'MI', 'CSK', 'IND'
 * @returns {string|null}
 */
export function getLogoUrl(shortCode) {
  if (!shortCode) return null;
  return ALL_LOGOS[shortCode.toUpperCase()] ?? null;
}

/**
 * Get the fallback emoji flag for a team by its short code.
 * @param {string} shortCode
 * @returns {string}
 */
export function getTeamFlag(shortCode) {
  if (!shortCode) return '🏏';
  return TEAM_FLAGS[shortCode.toUpperCase()] ?? '🏏';
}

/**
 * Get the league logo URL.
 * @param {string} leagueId - e.g. 'ipl', 'icc', 'bbl'
 * @returns {string|null}
 */
export function getLeagueLogo(leagueId) {
  if (!leagueId) return null;
  return LEAGUE_LOGOS[leagueId.toLowerCase()] ?? null;
}

export default ALL_LOGOS;
