import { GAUGE_SHAPE } from './GAUGE_SHAPE';
import { gaugeArc } from './gaugeArc';

export const GAUGE_DIAL: string = gaugeArc(-GAUGE_SHAPE.sweep, GAUGE_SHAPE.sweep);
