export const STAGES = Object.freeze(['conceived', 'planned', 'built', 'tested', 'deployed']);
const KINDS = Object.freeze({ planned: 'plan', built: 'artifact', tested: 'test', deployed: 'deployment' });
const nonempty = value => typeof value === 'string' && value.trim().length > 0;
const copy = value => structuredClone(value);

export function createExperiment(id, title) {
  if (!nonempty(id) || !nonempty(title)) throw new TypeError('Experiment id and title required');
  return { schemaVersion: 1, id: id.trim(), title: title.trim(), stage: 'conceived', evidence: [] };
}

export function advanceExperiment(experiment, target, evidence) {
  if (experiment?.schemaVersion !== 1 || !Array.isArray(experiment.evidence)) throw new TypeError('Invalid experiment');
  const index = STAGES.indexOf(experiment.stage);
  if (index < 0 || index >= STAGES.length - 1 || STAGES[index + 1] !== target) throw new Error('Only the next stage is permitted');
  if (!evidence || evidence.kind !== KINDS[target] || !nonempty(evidence.id) || !nonempty(evidence.reference) || !nonempty(evidence.recordedAt) || !Number.isFinite(Date.parse(evidence.recordedAt))) throw new TypeError('Stage evidence required');
  if (experiment.evidence.some(item => item.id === evidence.id.trim())) throw new Error('Duplicate evidence id');
  if (target === 'tested' && evidence.outcome !== 'pass') throw new Error('Passing test evidence required');
  if (target === 'deployed' && evidence.outcome !== 'verified') throw new Error('Verified deployment evidence required');
  const record = { id: evidence.id.trim(), kind: evidence.kind, reference: evidence.reference.trim(), recordedAt: evidence.recordedAt, ...(evidence.outcome === undefined ? {} : { outcome: evidence.outcome }) };
  return { ...copy(experiment), stage: target, evidence: [...copy(experiment.evidence), record] };
}
