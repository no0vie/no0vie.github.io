# Development Constitution

Status: mandatory development and publication policy for stable products.

This constitution defines reusable principles for changing stable products. Project-specific commands, paths, architecture, and operational details remain in each project's own documentation.

## 1. Stability First

Stability of the existing product takes priority over delivery speed. Every change must account for established user journeys, compatibility, operations, and a practical recovery path. Avoid architecture changes, broad refactors, and dependency additions unless the approved scope requires them.

## 2. Spec-Driven Development

Significant changes require an agreed specification that defines:

- purpose and scope;
- non-goals and constraints;
- acceptance criteria;
- verification strategy;
- publication conditions.

Small, low-risk corrections do not require a large standalone specification, but their intent and expected result must still be clear.

## 3. Branch Isolation

Significant changes to a stable product belong in a dedicated branch. Recommended prefixes are:

- `feat/*` — new functionality;
- `fix/*` — defect correction;
- `refactor/*` — implementation restructuring;
- `chore/*` — maintenance and infrastructure;
- `docs/*` — documentation;
- `hotfix/*` — urgent production correction.

The branch name must match the work. Direct changes to the primary branch require an explicit exception from the owner.

## 4. Small and Reviewable Changes

Changes must be bounded, understandable, and independently verifiable. Do not combine unrelated work, include another contributor's changes in a commit, perform mass formatting, or hide a broad refactor inside a small correction.

## 5. Engineering Ownership

AI agents may accelerate analysis and implementation but do not replace developer responsibility. Architecture, implementation quality, security, privacy, and publication remain under owner control.

An AI agent must disclose material ambiguity, assumptions, unverified scenarios, specification deviations, and discovered risks. Generated output is a proposal until reviewed and verified.

## 6. Security and Privacy by Default

Public materials must contain only the information needed for their intended purpose. Reviews involving commercial work must consider:

- confidentiality and NDA restrictions;
- personal data and commercial secrets;
- internal operational information;
- whether combined details identify a specific non-public system;
- whether Git history preserves information removed from the final file.

A clean working-tree version does not prove that new commits or generated artifacts are safe to publish.

## 7. Verification Before Publication

Before publishing a significant change, verify the implementation, run relevant automated and manual checks, and assess publication risks. Never present an expected or unverified result as measured or confirmed. Reports must distinguish completed checks from omitted, blocked, or failed checks.

## 8. Explicit Publication Control

Implementation, local commit, push, pull request creation, merge, and deployment are separate technical stages. Approval must identify which stages it covers and must not silently imply authorization for undisclosed later actions. When automatic deployment is an established and agreed part of a project's release process, explicit merge approval may also authorize that deployment if the owner is informed before approving the merge. A separate deployment gate is required when project policy requires it, publication has elevated operational risk, release timing needs a separate decision, or automatic deployment was not included in the approval. Significant changes to stable public products require explicit owner approval before their first public publication.

## 9. Reversibility

Significant changes need an understandable rollback method. Prefer additive and reversible changes. Destructive operations, history rewriting, force pushes, and irreversible migrations require separate approval and a recovery plan.

## 10. Documentation and Evidence

Documentation must match the product's actual state. Preserve enough evidence to support decisions and verification without retaining unnecessary internal detail. Keep confirmed outcomes separate from reported observations, estimates, assumptions, and expected effects.

## Change Classification

Use the strictest applicable level. A small diff is not a reason to downgrade a Sensitive change.

### Lightweight

For small local corrections, typographical changes, and low-risk cosmetic updates.

Required:

- limited diff;
- relevant verification;
- no new material risk.

### Standard

For significant functionality, content, or architecture changes.

Required:

- dedicated branch;
- agreed specification;
- acceptance criteria;
- implementation verification;
- pre-push review;
- explicit publication approval.

### Sensitive

For changes involving security, personal data, commercial projects, public technical case studies, infrastructure, or potentially confidential information.

Required:

- every Standard requirement;
- mandatory Security & Confidentiality Review;
- explicit disposition of identified risks;
- explicit approval before the first push.

## Pre-Push Security & Confidentiality Review

This review must happen before changes first enter a public remote repository. A merge review does not replace it.

### Reviewed scope

Review all material that would become public:

- the complete diff against the agreed base branch;
- every new commit and each intermediate file version in those commits;
- new and modified source, documentation, tests, fixtures, and comments;
- commit messages and the proposed pull request title and description;
- generated PDFs, metadata, links, and other public artifacts.

Reviewing only the final working tree is insufficient.

### Risk categories

Look for:

- credentials, API keys, tokens, and other secrets;
- personal data;
- internal URLs, infrastructure addresses, and operational identifiers;
- commercial source code or corporate documentation;
- excessive internal architecture or protection-mechanism details;
- descriptions of known operational weaknesses;
- combinations of facts that identify a specific commercial system;
- unsupported business metrics or legal claims;
- information potentially restricted by an NDA.

Do not repeat sensitive findings verbatim in a public report.

### Risk levels

- **LOW** — generalized engineering achievements, public technologies, and standard practices.
- **MEDIUM** — unnecessary internal process, implementation, or operational detail. Propose safer wording and obtain an owner decision.
- **HIGH** — secrets, personal data, commercial source code, explicitly restricted material, or substantial security disclosure. Publication is blocked until remediation and re-review.

If corporate restrictions are uncertain, request owner verification. AI review is not legal advice and does not establish NDA compliance.

### Independent review

For Standard changes, propose independent review when the nature of the change warrants it. For Sensitive changes:

1. perform a preliminary Security & Confidentiality Review;
2. prepare a concise report;
3. propose a second review by another agent or a separate session;
4. wait for the owner's decision before the first push.

Do not call a single-agent analysis independent.

### Report format

Use this structure:

```text
Security & Confidentiality Review
- Change classification:
- Reviewed scope:
- Findings:
- Risk level:
- Recommended mitigations:
- Remaining uncertainties:
- Publication recommendation:
```

Allowed recommendations:

- `READY FOR APPROVAL`
- `REVIEW REQUIRED`
- `BLOCKED`

`READY FOR APPROVAL` is not permission to push.

## Automation Guidance

Secret scanning, local pre-push hooks, commit-range checks, CI controls, and generated-artifact inspection can strengthen this process. Automation is defense in depth: CI cannot replace a review that must occur before the first public push. Introduce security infrastructure proportionately and only within an approved scope.
