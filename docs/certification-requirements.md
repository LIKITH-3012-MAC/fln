# FLN Certification Requirements: Balvatika to Class 3

> **Specification Reference:** Issue [#836](https://github.com/vicharanashala/fln/issues/836)  
> **Scope:** Balvatika and Classes 1–3. Class 4 and above are outside the FLN certification scope and belong to Tenali.  
> **Decision status:** Balvatika core concepts and assessment modes are sourced from Pavani ma'am's research document §5a. Class 1–3 rows are explicitly interim and require curriculum-lead confirmation; this document does not present them as approved decisions.

## 1. Purpose and decisions

This document records which S-code concepts are core for the end-of-year FLN skill record and how each is assessed.

1. **No pass or fail:** report acquired skills using Beginner (a lot of support), Progressing (some support) and Proficient (on their own), with neutral icons rather than marks or grades.
2. **Two assessment sheets:** student worksheet evidence is `written`; teacher observation evidence is `observed`; a concept may use `both`.
3. **Evidence rule:** use approximately three pieces of written evidence per concept; provisionally, 2 of 3 correct is Proficient. A teacher observation records one of the three levels.
4. **Core scope:** core concepts are the NIPUN Bharat targets listed below. Other assessed concepts are reported as areas to strengthen and do not block completion.
5. **Cycle rule:** the end-of-year record is complete only when every core concept has a level. Otherwise it is incomplete and identifies missing concepts. Mid-year is a progress report, not an end-of-year certificate.
6. **Grouping:** list assessed concepts under their NCF competency (C-8.x), mark core concepts, and show each competency at the lowest level among its concepts.
7. **Parent view:** show areas to improve and practical home support; do not show a readiness band or pass/fail framing.

## 2. Core concepts and assessment modes

The S-code is the durable key. Current level numbers are included only as a cross-reference and must match `backend/src/config/curriculumMap.ts`; do not use level numbers as identifiers.

| Class | Concept ID | Current level | Curriculum title (must match curriculumMap.ts) | assessmentMode | Source | Decision status |
|---|---|---:|---|---|---|---|
| Balvatika | S3.1 | L19 | Numeral Recognition (1-10) | written | Pavani ma'am, research document §5a | Sourced |
| Balvatika | S3.2 | L20 | Numeral-Quantity Correspondence | both | Pavani ma'am, research document §5a | Sourced |
| Balvatika | S3.3 | L21 | Numeral Comparison (Object-Mediated) | written | Pavani ma'am, research document §5a | Sourced |
| Balvatika | S3.4 | L22 | Seriation (Up to 5 Objects, by Size/Length/Weight) | both | Pavani ma'am, research document §5a | Sourced |
| Balvatika | S3.5 | L23 | Flexible Classification | both | Pavani ma'am, research document §5a | Sourced |
| Balvatika | S3.7 | L25 | Comparative Vocabulary (Formalizing) | both | Pavani ma'am, research document §5a (rows 24–25) | Sourced |
| Class 1 | S4.3 | L49 | Counting Objects to 20 | both | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.4 | L50 | Reading & Writing Numerals to 99 | written | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.6 | L52 | Single-Digit Addition | written | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.7 | L53 | Single-Digit Subtraction | written | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.8 | L54 | 3D Shape Properties | both | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.9 | L56 | Non-Standard Length Estimation | observed | Interim assignment | Provisional — confirmation pending |
| Class 1 | S4.10 | L57 | Non-Standard Capacity Estimation | observed | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.1 | L61 | Reading & Writing 3-Digit Numbers | written | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.4 | L64 | 2-Digit Addition with Regrouping | written | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.5 | L65 | 2-Digit Subtraction with Regrouping | written | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.6 | L66 | Multiplication as Repeated Addition | written | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.7 | L67 | Division as Equal Sharing | both | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.8 | L68 | Multiplication Tables (2,3,4,5,10) | written | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.11 | L70 | Uniform Non-Standard Measurement | observed | Interim assignment | Provisional — confirmation pending |
| Class 2 | S5.12 | L71 | 2D Shape Set Identification | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.4 | L81 | Reading & Writing 4-Digit Numbers | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.5 | L82 | 3-Digit Addition & Subtraction Problems | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.6 | L83 | Full Multiplication Tables (2-10) | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.7 | L84 | Division Facts & Inverse Relation | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.8 | L85 | Standard Measurement Units | both | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.9 | L86 | Relating 2D Faces to 3D Solids | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.10 | L87 | Telling Time (Hours & Half-Hours) | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.12 | L89 | Formal Fractions (Half/Quarter) | written | Interim assignment | Provisional — confirmation pending |
| Class 3 | S6.13 | L90 | Pattern Rules & Generalization | written | Interim assignment | Provisional — confirmation pending |

**Important:** Balvatika rows are the six concepts specified in Pavani ma'am's research document §5a. Class 1–3 rows are an interim assignment based on the stated Student / Teacher / Both principle. They must be confirmed by Pavani ma'am and/or Amrita ma'am before being treated as final policy. The level numbers and titles above are copied from the current curriculum map, not inferred from a previous numbering scheme.

## 3. How a level is set

### Written evidence

Collect approximately three scored pieces of evidence for a concept. The provisional rule is:

- **Proficient:** at least 2 of 3 correct (the child works independently).
- **Progressing:** some correct evidence, but the child still needs some support.
- **Beginner:** no correct evidence in the assessed set; the child needs substantial support.
- **Not yet assessed:** no valid evidence exists. This is not Beginner.

The 2-of-3 threshold is provisional and should remain versioned in code so it can be changed if the curriculum leads revise it.

### Teacher observation

The teacher records one of Beginner, Progressing or Proficient for an observed concept. A record explicitly marked not yet assessed contributes no level.

### Concepts assessed by both methods

The proposed rule is to use the lower of the written and observation levels when both are available, because Proficient means the child can perform independently. If only one source is available, use that source; if neither is available, the concept remains not yet assessed. **This is a proposal pending confirmation by Pavani ma'am / Amrita ma'am, not a final policy decision.**

## 4. Content to fix before a concept is certified

1. **S6.12 (L89):** the current curriculum title says “Formal Fractions (Half/Quarter)”, but the Class 3 NIPUN target includes three-fourths and “of a collection”. The NCF numeracy tables do not provide a fractions outcome; use the NIPUN source to settle the exact content before certification.
2. **S5.8 (L68):** the current curriculum title includes tables 2, 3, 4, 5 and 10. The NIPUN target and research document specify tables 2, 3 and 4. Certification items should use 2, 3 and 4 until the curriculum map/content is reconciled.
3. **Calendar:** NCF Table 38 places naming days of the week and months at age 5–6 (S3.24, Balvatika), while the NIPUN material places calendar reading in Class 3. The class whose core includes calendar reading is unresolved.
4. **S3.6:** keep it out of the Balvatika core list. The NCF Table 32 age 5–6 outcome about arranging up to five objects by size, length or weight maps to S3.4. The NIPUN sequencing target still needs source review (research document §8.4).

## 5. Open questions

The following are curriculum decisions, not engineering defaults. Owners are listed so implementation does not silently turn an interim proposal into policy.

| Open question | Owner | Current position |
|---|---|---|
| Confirm the written Student / Both / Teacher assessment column for Classes 1–3 | Pavani ma'am | The rows above are interim assignments. |
| Confirm the exact S6.12 fraction scope, including three-fourths and fractions of a collection | Pavani ma'am / Amrita ma'am | Current curriculum title is incomplete relative to the cited NIPUN target. |
| Decide whether calendar reading is core in Balvatika or Class 3 | Pavani ma'am / Amrita ma'am | S3.24 and S5.14 exist in the curriculum; no extra core row is added here. |
| Confirm the number of questions/evidence items per concept | Pavani ma'am / Amrita ma'am | About three is provisional; #593 says 8–10 questions while the research document says about 25. |
| Confirm how to combine written and observed levels for `both` concepts | Pavani ma'am / Amrita ma'am | Proposed rule: use the lower level when both are available. |

---

## Implementation notes

- The machine-readable assessment-mode registry remains owned by the existing #850 implementation. This document records the requirements; it does not create a second assessment-mode map.
- Competency grouping remains owned by `backend/src/config/ncfCompetencies.ts` from #849. Do not duplicate its mapping here.
- The S-code is the stable concept key. Current level numbers are display references only.
- Class 4 and above are outside this FLN specification.
