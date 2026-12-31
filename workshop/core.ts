/** Local Workshop prototype. Actor identifiers and reviews are not authenticated. */
export interface Checkpoint {
  id: string;
  moduleId: string;
  artifactType: string;
  objective: string;
  minimumScore: number;
}
export interface Mission {
  id: string;
  title: string;
  checkpoints: readonly Checkpoint[];
}
export interface Submission {
  checkpointId: string;
  artifactId: string;
  artifactType: string;
  learnerId: string;
  evidenceId: string;
  review?: {
    reviewerId: string;
    role: 'mentor' | 'creator';
    score: number;
    feedback: string;
  };
}

export const oscillationMission: Mission = {
  id: 'workshop-oscillation-001',
  title: 'Del movimiento a la frecuencia',
  checkpoints: [
    { id: 'model', moduleId: 'math-foundations', artifactType: 'model-notebook', objective: 'Modelar x(t) = A sin(2πft) y justificar unidades.', minimumScore: 0.8 },
    { id: 'experiment', moduleId: 'physics-mechanics-lab', artifactType: 'measurement-dataset', objective: 'Simular una oscilación y comparar período y frecuencia.', minimumScore: 0.8 },
    { id: 'evidence', moduleId: 'cimientos-knowledge-practice', artifactType: 'evidence-log', objective: 'Documentar hipótesis, parámetros, resultados y limitaciones.', minimumScore: 0.8 },
  ],
};

const present = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;
const unitScore = (value: number): boolean =>
  Number.isFinite(value) && value >= 0 && value <= 1;

export function evaluateMission(mission: Mission, learnerId: string, submissions: readonly Submission[]) {
  if (!present(learnerId) || mission.checkpoints.length === 0 ||
      new Set(mission.checkpoints.map(c => c.id)).size !== mission.checkpoints.length ||
      mission.checkpoints.some(c => !present(c.id) || !unitScore(c.minimumScore))) {
    throw new Error('Invalid mission or learner');
  }
  const checkpoints = mission.checkpoints.map(checkpoint => {
    const matches = submissions.filter(s => s.checkpointId === checkpoint.id);
    const s = matches[0];
    let reason = 'accepted';
    if (matches.length !== 1) reason = matches.length ? 'duplicate-submission' : 'missing-submission';
    else if (s.learnerId !== learnerId || s.artifactType !== checkpoint.artifactType ||
      !present(s.artifactId) || !present(s.evidenceId)) reason = 'invalid-evidence';
    else if (submissions.filter(other => other.evidenceId === s.evidenceId || other.artifactId === s.artifactId).length !== 1) reason = 'reused-evidence';
    else if (!s.review) reason = 'awaiting-review';
    else if (!present(s.review.reviewerId) || s.review.reviewerId === learnerId ||
      !['mentor', 'creator'].includes(s.review.role) || !unitScore(s.review.score) ||
      !present(s.review.feedback)) reason = 'invalid-review';
    else if (s.review.score < checkpoint.minimumScore) reason = 'revision-required';
    return { checkpointId: checkpoint.id, accepted: reason === 'accepted', reason };
  });
  const accepted = checkpoints.filter(c => c.accepted).length;
  const unexpected = submissions.some(s => !mission.checkpoints.some(c => c.id === s.checkpointId));
  return { missionId: mission.id, checkpoints, accepted, total: checkpoints.length,
    complete: !unexpected && accepted === checkpoints.length, unexpectedSubmission: unexpected };
}

/** Synthetic data only; no physical measurements are implied. */
export function simulateOscillation(amplitude: number, frequencyHz: number, sampleRateHz: number, durationSeconds: number) {
  if (![amplitude, frequencyHz, sampleRateHz, durationSeconds].every(Number.isFinite) ||
      amplitude <= 0 || frequencyHz <= 0 || sampleRateHz <= 2 * frequencyHz ||
      durationSeconds <= 0 || sampleRateHz * durationSeconds > 100000 ||
      !Number.isFinite(1 / frequencyHz)) throw new Error('Invalid simulation parameters');
  const count = Math.floor(sampleRateHz * durationSeconds);
  if (count < 2) throw new Error('At least two samples required');
  return Array.from({ length: count }, (_, i) => {
    const time = i / sampleRateHz;
    const phase = 2 * Math.PI * (frequencyHz / sampleRateHz) * i;
    return { timeSeconds: time, displacement: amplitude * Math.sin(phase) };
  });
}
