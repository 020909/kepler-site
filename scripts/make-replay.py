#!/usr/bin/env python3
"""Pack one real PushT model test (kepler-app examples/model-tests/diffusion-vs-vqbet-pusht, seed 1000)
into content/replay-pusht.json for the site's replay: agent, block pose, contact and gap per step, both models."""
import json, os
APP = os.environ.get('KEPLER_APP', os.path.expanduser('~/Desktop/kepler-app'))
EX = os.path.join(APP, 'examples/model-tests/diffusion-vs-vqbet-pusht')
run = json.load(open(os.path.join(EX, 'run.json')))
eps = [json.loads(l) for l in open(os.path.join(EX, 'episodes.jsonl'))]
out = {'source': 'examples/model-tests/diffusion-vs-vqbet-pusht', 'seed': 1000, 'goal': [256, 256, 0.7853981633974483], 'models': []}
for m in run['config']['models']:
    rows = [json.loads(l) for l in open(os.path.join(EX, 'audit', m['label'], 'pusht-1000.jsonl'))]
    ep = next(e for e in eps if e['label'] == m['label'] and e['seed'] == 1000)
    r1 = lambda v: round(v, 1)
    out['models'].append({
        'label': m['label'], 'id': m['id'], 'success': ep['success'], 'maxReward': round(ep['max_reward'], 2),
        'agent': [[r1(x) for x in r['agent']] for r in rows],
        'block': [[r1(r['block'][0]), r1(r['block'][1]), round(r['block'][2], 3)] for r in rows],
        'contact': [1 if r.get('contact') else 0 for r in rows],
        'gap': [r1(r['gap']) for r in rows],
    })
json.dump(out, open(os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'content/replay-pusht.json'), 'w'), separators=(',', ':'))
print('ok', [(m['id'], m['maxReward'], sum(m['contact'])) for m in out['models']])
