import { niceScale } from './chart';

describe('niceScale', () => {
  it.each([
    [78.3, 81.9, [78, 79, 80, 81, 82]],
    [80, 80, [80, 80.2]],
    [-0.6, 0, [-0.6, -0.4, -0.2, 0]],
    [0, 0, [0, 0.2]],
  ])('umschließt %d bis %d mit runden Schritten', (low, high, ticks) => {
    expect(niceScale(low, high, 4).ticks).toEqual(ticks);
  });
});
