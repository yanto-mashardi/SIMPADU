import sample from './sample-workspace.json';
import type {WorkState} from './semester';
export const fullSampleVersion='DUMMY-COMPLETE-2026-1-v1';
export const fullSampleWork=():WorkState=>structuredClone(sample) as unknown as WorkState;
