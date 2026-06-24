// Copyright 2026 Google LLC
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     https://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import type { DesignSystemState } from '../../model/spec.js';
import {
  CANONICAL_ORDER,
  SECTION_ALIASES,
  resolveAlias,
} from '../../spec-config.js';
import type { RuleDescriptor, RuleFinding } from './types.js';

// Re-export for consumers
export { CANONICAL_ORDER, SECTION_ALIASES, resolveAlias };

const ORDER_MAP = new Map(CANONICAL_ORDER.map((s, i) => [s, i]));

export function sectionOrder(state: DesignSystemState): RuleFinding[] {
  const findings: RuleFinding[] = [];
  const sections = state.sections ?? [];

  if (sections.length === 0) return findings;

  let prevIdx = -1;
  let prevName = '';

  for (let i = 0; i < sections.length; i++) {
    const s = resolveAlias(sections[i]!);
    const idx = ORDER_MAP.get(s);
    
    if (idx !== undefined) {
      if (prevIdx !== -1 && prevIdx > idx) {
        findings.push({
          message: `Section '${prevName}' appears before '${s}', which is out of order. Expected order: ${CANONICAL_ORDER.join(', ')}`
        });
        break;
      }
      prevIdx = idx;
      prevName = s;
    }
  }

  return findings;
}

export const sectionOrderRule: RuleDescriptor = {
  name: 'section-order',
  severity: 'warning',
  description: 'Section order — warns when sections are out of canonical order.',
  run: sectionOrder,
};
