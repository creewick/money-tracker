import { createSearchCommands } from './createSearchCommands';
import { searchState } from './searchState';

export const searchActions = createSearchCommands(searchState);
