/**
 * Issue #836 — verify the certification requirements table against the live curriculum.
 *
 * Usage: npx tsx scripts/check-certification-requirements.ts
 * Exit 0 when every row is structurally valid and agrees with curriculumMap.ts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURRICULUM_MAPPING } from '../backend/src/config/curriculumMap';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOC_PATH = path.join(ROOT, 'docs', 'certification-requirements.md');
const VALID_MODES = new Set(['written', 'observed', 'both']);
const BALVATIKA_CORE = ['S3.1', 'S3.2', 'S3.3', 'S3.4', 'S3.5', 'S3.7'];

const CLASS_NUMBERS: Record<string, number> = {
  Balvatika: 0,
  'Class 1': 1,
  'Class 2': 2,
  'Class 3': 3,
};

function fail(problems: string[]): never {
  console.error(`Certification requirements check failed (${problems.length} problem(s)):`);
  for (const problem of problems) console.error(` - ${problem}`);
  process.exit(1);
}

function main(): void {
  if (!fs.existsSync(DOC_PATH)) {
    fail([`Requirements document not found: ${DOC_PATH}`]);
  }

  const lines = fs.readFileSync(DOC_PATH, 'utf8').split(/\r?\n/);
  const rows = lines
    .filter(line => /^\|/.test(line))
    .map(line => line.split('|').slice(1, -1).map(cell => cell.trim()))
    .filter(cells => cells.length === 7 && cells[0] !== 'Class' && !cells.every(cell => /^:?-{3,}:?$/.test(cell)));

  const problems: string[] = [];
  const seen = new Set<string>();
  const classByConcept = new Map<number, string[]>();

  if (rows.length === 0) problems.push('No certification concept rows were found in the requirements table.');

  for (const [index, cells] of rows.entries()) {
    const [className, conceptCell, levelCell, title, mode, source, decisionStatus] = cells;
    const rowLabel = `table row ${index + 1} (${className} / ${conceptCell})`;
    const classNumber = CLASS_NUMBERS[className];

    if (classNumber === undefined) {
      problems.push(`${rowLabel}: unsupported class "${className}" (only Balvatika and Classes 1–3 are in scope).`);
      continue;
    }

    const conceptMatch = conceptCell.match(/S\d+\.\d+/i);
    const conceptId = conceptMatch?.[0].toUpperCase() ?? '';
    if (!conceptId) {
      problems.push(`${rowLabel}: expected one S-code concept identifier; found "${conceptCell}".`);
      continue;
    }
    if (conceptCell !== conceptId) {
      console.warn(`Normalised non-canonical concept id "${conceptCell}" to "${conceptId}" in ${rowLabel}.`);
    }
    if (seen.has(conceptId)) problems.push(`${rowLabel}: duplicate concept id ${conceptId}.`);
    seen.add(conceptId);

    const levelMatch = levelCell.match(/^L?\s*(\d+)$/i);
    if (!levelMatch) problems.push(`${rowLabel}: level must be a number or L-number; found "${levelCell}".`);

    const config = Object.values(CURRICULUM_MAPPING).find(item => item.conceptId === conceptId);
    if (!config) {
      problems.push(`${rowLabel}: ${conceptId} is not present in CURRICULUM_MAPPING.`);
      continue;
    }

    if (config.stage !== classNumber + 3) {
      problems.push(`${rowLabel}: ${conceptId} belongs to curriculum stage ${config.stage}, not ${className}.`);
    }
    if (levelMatch && Number(levelMatch[1]) !== config.levelNumber) {
      problems.push(`${rowLabel}: ${conceptId} is L${config.levelNumber} in curriculumMap.ts, not ${levelCell}.`);
    }
    if (title !== config.levelTitle) {
      problems.push(`${rowLabel}: title must exactly match curriculumMap.ts ("${config.levelTitle}"), found "${title}".`);
    }
    if (!VALID_MODES.has(mode)) problems.push(`${rowLabel}: invalid assessmentMode "${mode}".`);
    if (!source) problems.push(`${rowLabel}: source is required.`);
    if (!decisionStatus) problems.push(`${rowLabel}: decision status is required.`);

    const ids = classByConcept.get(classNumber) ?? [];
    ids.push(conceptId);
    classByConcept.set(classNumber, ids);
  }

  const balvatika = classByConcept.get(0) ?? [];
  if (balvatika.length !== BALVATIKA_CORE.length ||
      BALVATIKA_CORE.some(id => !balvatika.includes(id)) ||
      balvatika.some(id => !BALVATIKA_CORE.includes(id))) {
    problems.push(`Balvatika core must be exactly: ${BALVATIKA_CORE.join(', ')}. Found: ${balvatika.join(', ')}.`);
  }

  for (const classNumber of [1, 2, 3]) {
    if ((classByConcept.get(classNumber) ?? []).length === 0) {
      problems.push(`Class ${classNumber} has no core concept rows.`);
    }
  }

  if (problems.length) fail(problems);
  console.log(`OK — validated ${rows.length} core concept rows across Balvatika and Classes 1–3 against curriculumMap.ts.`);
}

main();
