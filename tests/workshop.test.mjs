import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { evaluateMission, oscillationMission, simulateOscillation } from '../workshop/core.ts';

const mission = oscillationMission;
const learner = 'learner-test';
const valid = () => mission.checkpoints.map(c => ({
  checkpointId: c.id, learnerId: learner, artifactId: 'artifact-' + c.id,
  artifactType: c.artifactType, evidenceId: 'evidence-' + c.id,
  review: { reviewerId: 'mentor-test', role: 'mentor', score: 0.9, feedback: 'Verified rubric' }
}));
const evaluate = submissions => evaluateMission(mission, learner, submissions);

test('mission references canonical curriculum modules and artifact types', () => {
  const registry = JSON.parse(readFileSync(new URL('../curriculum/registry.json', import.meta.url)));
  for (const c of mission.checkpoints) {
    assert.ok(registry.modules.find(m => m.id === c.moduleId)?.artifactTypes.includes(c.artifactType));
  }
});
test('all reviewed checkpoints complete mission', () => assert.equal(evaluate(valid()).complete, true));
test('missing submission blocks completion', () => assert.equal(evaluate(valid().slice(1)).checkpoints[0].reason, 'missing-submission'));
test('unreviewed artifact stays pending', () => { const s=valid(); delete s[0].review; assert.equal(evaluate(s).checkpoints[0].reason, 'awaiting-review'); });
test('learner cannot review own work', () => { const s=valid(); s[0].review.reviewerId=learner; assert.equal(evaluate(s).checkpoints[0].reason, 'invalid-review'); });
test('low score requires revision', () => { const s=valid(); s[0].review.score=0.7; assert.equal(evaluate(s).checkpoints[0].reason, 'revision-required'); });
test('nonfinite and out-of-range scores rejected', () => { for(const score of [NaN, Infinity, -1, 1.1]) { const s=valid(); s[0].review.score=score; assert.equal(evaluate(s).checkpoints[0].reason, 'invalid-review'); } });
test('wrong learner or artifact type rejected', () => { const s=valid(); s[0].learnerId='other'; s[1].artifactType='wrong'; assert.equal(evaluate(s).accepted,1); });
test('reused evidence or artifact rejected', () => { const s=valid(); s[1].evidenceId=s[0].evidenceId; assert.equal(evaluate(s).accepted,1); const t=valid(); t[1].artifactId=t[0].artifactId; assert.equal(evaluate(t).accepted,1); });
test('duplicate checkpoint and unknown checkpoint rejected', () => { const s=valid(); assert.equal(evaluate([...s,s[0]]).complete,false); assert.equal(evaluate([...s,{...s[0],checkpointId:'unknown'}]).complete,false); });
test('empty or duplicate checkpoint mission rejected', () => { assert.throws(()=>evaluateMission({...mission,checkpoints:[]},learner,[])); assert.throws(()=>evaluateMission({...mission,checkpoints:[mission.checkpoints[0],mission.checkpoints[0]]},learner,[])); });
test('oscillation samples match known quarter cycle', () => { const s=simulateOscillation(2,1,8,1); assert.equal(s.length,8); assert.ok(Math.abs(s[2].displacement-2)<1e-12); assert.ok(Math.abs(s[4].displacement)<1e-12); assert.equal(s[2].timeSeconds,0.25); });
test('simulation rejects aliasing, invalid or excessive allocations', () => { for(const p of [[1,10,20,1],[1,1,100000,2],[NaN,1,8,1],[1,1,8,0.01]]) assert.throws(()=>simulateOscillation(...p)); });
