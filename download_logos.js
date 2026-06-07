import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Comprehensive list of target short names and their corresponding Wikipedia article titles
const TEAMS = {
  // IPL
  mi: { title: 'Mumbai_Indians', fallback: 'Mumbai_Indians_Logo.svg' },
  csk: { title: 'Chennai_Super_Kings', fallback: 'Chennai_Super_Kings_Logo.svg' },
  rcb: { title: 'Royal_Challengers_Bengaluru', fallback: 'Royal_Challengers_Bengaluru_Logo.svg' },
  kkr: { title: 'Kolkata_Knight_Riders', fallback: 'Kolkata_Knight_Riders_Logo.svg' },
  rr: { title: 'Rajasthan_Royals', fallback: 'Rajasthan_Royals_Logo.svg' },
  srh: { title: 'Sunrisers_Hyderabad', fallback: 'Sunrisers_Hyderabad.svg' },
  dc: { title: 'Delhi_Capitals', fallback: 'Delhi_Capitals.svg' },
  pbks: { title: 'Punjab_Kings', fallback: 'Punjab_Kings_Logo.svg' },
  gt: { title: 'Gujarat_Titans', fallback: 'Gujarat_Titans_Logo.svg' },
  lsg: { title: 'Lucknow_Super_Giants', fallback: 'Lucknow_Super_Giants_Logo.svg' },

  // International
  ind: { title: 'India_national_cricket_team', fallback: 'Board_of_Control_for_Cricket_in_India_Logo_(2024).svg' },
  aus: { title: 'Australia_national_cricket_team', fallback: 'Australia_cricket_logo.svg' },
  eng: { title: 'England_cricket_team', fallback: 'England_cricket_team_logo.svg' },
  pak: { title: 'Pakistan_national_cricket_team', fallback: 'Pakistan_cricket_team_logo.png' },
  nz: { title: 'New_Zealand_national_cricket_team', fallback: 'Logo_of_cricket_New_zealand_Team.png' },
  sa: { title: 'South_Africa_national_cricket_team', fallback: 'Southafrica_cricket_logo.svg' },
  wi: { title: 'West_Indies_cricket_team', fallback: 'Cricket_West_Indies_Logo_2017.svg' },
  sl: { title: 'Sri_Lanka_national_cricket_team', fallback: 'Sri_Lanka_Cricket_Cap_Insignia.svg' },
  ban: { title: 'Bangladesh_national_cricket_team', fallback: 'Bangladesh_Cricket_Board_Logo.svg' },
  afg: { title: 'Afghanistan_national_cricket_team', fallback: 'Afghanistan_cricket_board_logo.jpg' },

  // BBL
  sco: { title: 'Perth_Scorchers', fallback: 'Perth_Scorchers_logo.svg' },
  six: { title: 'Sydney_Sixers', fallback: 'Sydney_Sixers_logo.svg' },
  sta: { title: 'Melbourne_Stars', fallback: 'Melbourne_Stars_logo.svg' },
  ren: { title: 'Melbourne_Renegades', fallback: 'Melbourne_Renegades_Logo.svg' },
  hea: { title: 'Brisbane_Heat', fallback: 'Brisbane_Heat_logo.svg' },
  str: { title: 'Adelaide_Strikers', fallback: 'Adelaide_Strikers_logo.svg' },
  hur: { title: 'Hobart_Hurricanes', fallback: 'Hobart_Hurricanes_logo.svg' },
  thu: { title: 'Sydney_Thunder', fallback: 'Sydney_Thunder_logo.svg' },

  // PSL
  kk: { title: 'Karachi_Kings', fallback: 'Karachi_Kings.png' },
  lq: { title: 'Lahore_Qalandars', fallback: 'Lahore_Qalandars.png' },
  ms: { title: 'Multan_Sultans', fallback: 'Multan_Sultans.svg' },
  pz: { title: 'Peshawar_Zalmi', fallback: 'Peshawar_Zalmi_logo.png' },
  iu: { title: 'Islamabad_United', fallback: 'Islamabad_United_logo.png' },
  qg: { title: 'Quetta_Gladiators', fallback: 'Quetta_Gladiators.png' },

  // CPL
  tkr: { title: 'Trinbago_Knight_Riders', fallback: 'Trinbago_Knight_Riders_logo.svg' },
  jt: { title: 'Jamaica_Tallawahs', fallback: 'CPL_JAM.svg' },
  br: { title: 'Barbados_Royals', fallback: 'Barbados_Tridents_New_Logo.svg' },
  ghr: { title: 'Guyana_Amazon_Warriors', fallback: 'Guyana_Amazon_Warriors_(logo).svg' },
  skw: { title: 'St_Kitts_&_Nevis_Patriots', fallback: 'St_Kitts_and_Nevis_Patriots.png' },
  slk: { title: 'Saint_Lucia_Kings', fallback: 'Saint_Lucia_Kings_svg_logo.svg' },

  // Leagues
  league_ipl: { title: 'Indian_Premier_League', fallback: 'Indian_Premier_League_Official_Logo.svg' },
  league_icc: { title: 'International_Cricket_Council', fallback: 'International_Cricket_Council_(logo).svg' },
  league_bbl: { title: 'Big_Bash_League', fallback: 'Big_Bash_League_(logo).png' },
  league_psl: { title: 'Pakistan_Super_League', fallback: 'Official_logo_of_Pakistan_Super_League.png' },
  league_cpl: { title: 'Caribbean_Premier_League', fallback: 'Caribbean_Premier_League_logo.webp' },
};

const outputDir = path.join(__dirname, 'public', 'logos');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Helper to compute MD5 of a string
function md5(str) {
  return crypto.createHash('md5').update(str).digest('hex');
}

// Clean and decode a filename to ensure it is Wikipedia-safe
function cleanFilename(filename) {
  let clean = decodeURIComponent(filename).trim();
  // Strip square brackets if present e.g. [[File:Logo.svg -> File:Logo.svg
  clean = clean.replace(/^\[\[/, '').replace(/\]\]$/, '');
  // Split by | to handle options like [[File:Logo.svg|thumb|...]]
  clean = clean.split('|')[0].trim();
  // Strip standard File: or Image: prefixes if present
  const filePrefixMatch = clean.match(/^(?:File|Image):(.*)/i);
  if (filePrefixMatch) {
    clean = filePrefixMatch[1].trim();
  }
  // Replace spaces with underscores
  return clean.replace(/\s+/g, '_');
}

// Extract logo filename from Wikipedia Section 0 wikitext
function parseLogoFilename(wikitext) {
  const patterns = [
    /\|\s*image\s*=\s*([^|}\n]+)/i,
    /\|\s*logo\s*=\s*([^|}\n]+)/i,
    /\|\s*logo_image\s*=\s*([^|}\n]+)/i,
    /\|\s*image_logo\s*=\s*([^|}\n]+)/i,
    /\|\s*team_logo\s*=\s*([^|}\n]+)/i,
    /\|\s*club_crest\s*=\s*([^|}\n]+)/i,
    /\|\s*image_crest\s*=\s*([^|}\n]+)/i
  ];

  for (const pattern of patterns) {
    const match = wikitext.match(pattern);
    if (match) {
      const candidate = match[1].trim();
      // Skip empty, default, or formatting flags
      if (candidate && !candidate.startsWith('{{') && !candidate.includes('image_placeholder')) {
        return cleanFilename(candidate);
      }
    }
  }
  return null;
}

// Fetch the logo filename from Wikipedia API
async function fetchLogoFilenameFromWiki(title) {
  const url = `https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvsection=0&titles=${encodeURIComponent(title)}&redirects=1&format=json`;
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'CricPulseLogoDownloader/1.0 (contact: admin@cricpulse.com)' }
    });
    if (!res.ok) return null;
    const data = await res.json();
    const pages = data.query?.pages;
    if (!pages) return null;
    const pageId = Object.keys(pages)[0];
    if (pageId === '-1') return null; // Page not found
    const wikitext = pages[pageId].revisions?.[0]?.['*'];
    if (!wikitext) return null;
    return parseLogoFilename(wikitext);
  } catch (e) {
    console.error(`Error querying Wikipedia API for ${title}:`, e.message);
    return null;
  }
}

// Try downloading from a specific direct URL
async function tryDownloadUrl(url) {
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) CricPulseDownloader/1.0 (contact: admin@cricpulse.com)'
      }
    });
    if (response.ok) {
      const buffer = Buffer.from(await response.arrayBuffer());
      return buffer;
    }
  } catch (error) {
    // Fail silently to try other fallback URLs
  }
  return null;
}

// Attempt to download a logo given its Wikipedia filename
async function downloadLogo(name, filename) {
  const dest = path.join(outputDir, `${name}.png`);
  const hash = md5(filename);
  const a = hash[0];
  const ab = hash.substring(0, 2);

  // We have a list of potential Wikipedia URL formats:
  // 1. /wikipedia/en/thumb (SVG to PNG thumbnail)
  // 2. /wikipedia/commons/thumb (SVG to PNG thumbnail on Commons)
  // 3. /wikipedia/en/thumb (PNG/JPG thumbnail with no .png appended)
  // 4. /wikipedia/commons/thumb (PNG/JPG thumbnail on Commons with no .png appended)
  // 5. /wikipedia/en/ (Original file direct)
  // 6. /wikipedia/commons/ (Original file on Commons direct)
  const isSvg = filename.toLowerCase().endsWith('.svg');

  const urls = [];

  if (isSvg) {
    urls.push(`https://upload.wikimedia.org/wikipedia/en/thumb/${a}/${ab}/${filename}/250px-${filename}.png`);
    urls.push(`https://upload.wikimedia.org/wikipedia/commons/thumb/${a}/${ab}/${filename}/250px-${filename}.png`);
  } else {
    urls.push(`https://upload.wikimedia.org/wikipedia/en/thumb/${a}/${ab}/${filename}/250px-${filename}`);
    urls.push(`https://upload.wikimedia.org/wikipedia/commons/thumb/${a}/${ab}/${filename}/250px-${filename}`);
    urls.push(`https://upload.wikimedia.org/wikipedia/en/thumb/${a}/${ab}/${filename}/250px-${filename}.png`);
    urls.push(`https://upload.wikimedia.org/wikipedia/commons/thumb/${a}/${ab}/${filename}/250px-${filename}.png`);
  }
  
  // As a final fallback, try downloading the raw original file
  urls.push(`https://upload.wikimedia.org/wikipedia/en/${a}/${ab}/${filename}`);
  urls.push(`https://upload.wikimedia.org/wikipedia/commons/${a}/${ab}/${filename}`);

  for (const url of urls) {
    const buffer = await tryDownloadUrl(url);
    if (buffer) {
      await fs.promises.writeFile(dest, buffer);
      console.log(`✓ Saved logo for [${name}] from ${url}`);
      return true;
    }
  }

  return false;
}

async function main() {
  console.log('Starting CricPulse Dynamic Logo Downloader (Incremental mode)...');
  console.log(`Target Output Directory: ${outputDir}`);

  let successCount = 0;
  let skippedCount = 0;
  let totalCount = Object.keys(TEAMS).length;

  for (const [name, meta] of Object.entries(TEAMS)) {
    const dest = path.join(outputDir, `${name}.png`);
    
    // Check if the logo is already successfully downloaded
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
      console.log(`- Skipping [${name}]. Already downloaded at ${dest}`);
      skippedCount++;
      successCount++;
      continue;
    }

    console.log(`\nProcessing [${name}] (Page: ${meta.title})...`);

    let filename = await fetchLogoFilenameFromWiki(meta.title);
    if (filename) {
      console.log(`  Dynamic filename resolved: "${filename}"`);
    } else {
      filename = cleanFilename(meta.fallback);
      console.log(`  ⚠ Dynamic resolution failed. Using fallback: "${filename}"`);
    }

    const success = await downloadLogo(name, filename);
    if (success) {
      successCount++;
    } else {
      console.error(`  ✗ Failed to download logo for [${name}]`);
    }

    // Delay 2000ms to completely respect Wikimedia Commons rate limit (Avoid 429 errors)
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log(`\n======================================================`);
  console.log(`Download finished! Skipped: ${skippedCount}, Total Success: ${successCount}/${totalCount}`);
  console.log(`======================================================`);
}

main();
