// Server-side choice lists for the free-trial form. The page passes them to the browser form as props,
// and the API checks answers against the same lists.
import { FEATURES } from './features';
import { INDUSTRIES } from './industries';
import { PT_STATES } from './professionalTax';

export const TRIAL_LISTS = {
  industries: [...INDUSTRIES.map((item) => item.name), 'Other'],
  states: PT_STATES.map((item) => item.name).sort((a, b) => a.localeCompare(b)),
  modules: FEATURES.map((item) => item.name),
};
