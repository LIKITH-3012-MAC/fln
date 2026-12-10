import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { CompetencyRequirement } from '../db';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SEED_FILE = path.resolve(__dirname, '../data/competencyRequirements.seed.json');

let cache: CompetencyRequirement[] | null = null;

function load(): CompetencyRequirement[] {
  if (cache) return cache;
  const parsed: unknown = JSON.parse(fs.readFileSync(SEED_FILE, 'utf-8'));
  if (!Array.isArray(parsed)) throw new Error('Certification requirements seed must be an array.');
  cache = parsed as CompetencyRequirement[];
  return cache;
}

export function getAllCompetencyRequirements(): CompetencyRequirement[] {
  return load();
}

export function getRequirementsForClassLevel(classNumber: number, level: number): CompetencyRequirement[] {
  return load().filter(requirement =>
    requirement.classNumber === classNumber && requirement.level === level
  );
}

export function getCoreConceptIds(classNumber: number, level: number): string[] {
  return getRequirementsForClassLevel(classNumber, level)
    .filter(requirement => requirement.isCore)
    .map(requirement => requirement.conceptId);
}

export type { CompetencyRequirement };
