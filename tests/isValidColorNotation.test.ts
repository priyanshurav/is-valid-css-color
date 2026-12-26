import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { isValidColorNotation } from '../src/isValidColorNotation.js';
import { CHARS } from './fixtures/chars.js';

describe('isValidColorNotation()', () => {
  describe('CSS Color Level 4: Color Function Syntax', () => {
    it('validates all standard color spaces', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(srgb-linear 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(display-p3-linear 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(display-p3 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(a98-rgb 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(prophoto-rgb 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(rec2020 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(xyz 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(xyz-d50 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(xyz-d65 1 0 0)'), true);
    });

    it('validates different numeric and percentage formats', () => {
      assert.equal(isValidColorNotation('color(srgb 0.5 0.5 0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb .1 .9 .5)'), true);
      assert.equal(isValidColorNotation('color(srgb 10% 20% 30%)'), true);
      assert.equal(isValidColorNotation('color(srgb -0.5 1.5 200%)'), true);
      assert.equal(isValidColorNotation('color(srgb 0 0 0)'), true);
      assert.equal(isValidColorNotation('color(srgb 1e-3 2e2 -3e-1)'), true);
      assert.equal(isValidColorNotation('color(srgb 1E-3 2E2 -3E-1)'), true);
      assert.equal(isValidColorNotation('color(srgb +1e-3 +2e2 -3e-1)'), true);
    });

    it('validates exponential numbers without an explicit integer mantissa', () => {
      assert.equal(isValidColorNotation('color(srgb .5e2 .2e1 .3e1)'), true);
      assert.equal(isValidColorNotation('color(srgb -.5e-2 0 0)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / .5e0)'), true);
    });

    it('validates negative zero', () => {
      assert.equal(isValidColorNotation('color(srgb -0 -0 -0)'), true);
      assert.equal(isValidColorNotation('color(srgb -0% -0% -0%)'), true);
      assert.equal(isValidColorNotation('color(srgb -0 -0 -0 / -0)'), true);
    });

    it('validates the none keyword', () => {
      assert.equal(isValidColorNotation('color(srgb none none none)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 none 20%)'), true);
    });

    it('validates valid alpha values', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 50%)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / .1)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / none)'), true);
      assert.equal(isValidColorNotation('color(srgb none none none / none)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 150%)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / -20%)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 1.5)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / -0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 1e-3)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 1E-3)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 1.0)'), true);
    });
  });

  describe('Formatting and Edge Cases', () => {
    it('is case-insensitive', () => {
      assert.equal(isValidColorNotation('COLOR(SRGB 1 0 0)'), true);
      assert.equal(isValidColorNotation('CoLoR(sRgB 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / NONE)'), true);
    });

    it('tolerates extreme whitespace', () => {
      assert.equal(isValidColorNotation('color(  srgb   1   0   0  )'), true);
      assert.equal(isValidColorNotation('color(\nsrgb\t1\n0\t0\n)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0/0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 /0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0/ 0.5)'), true);
      assert.equal(isValidColorNotation(' color(srgb 1 0 0)'), true);
      assert.equal(isValidColorNotation('color(srgb 1 0 0) '), true);
      assert.equal(isValidColorNotation('color(\fsrgb\f1\f0\f0\f/\f0.5\f)'), true);
    });

    it('validates positive sign prefix on channel values', () => {
      assert.equal(isValidColorNotation('color(srgb +1 +0 +0)'), true);
      assert.equal(isValidColorNotation('color(srgb +0.5 +0.5 +0.5)'), true);
      assert.equal(isValidColorNotation('color(srgb +1 0 0 / +0.5)'), true);
    });

    it('validates out-of-bounds values', () => {
      assert.equal(isValidColorNotation('color(srgb -1000 500 -500)'), true);
      assert.equal(isValidColorNotation('color(srgb 500% -500% 1000%)'), true);
      assert.equal(isValidColorNotation('color(display-p3 -200% 300% -400%)'), true);
      assert.equal(isValidColorNotation('color(rec2020 2000 -2000 0)'), true);
      assert.equal(isValidColorNotation('color(xyz -50 100 999999)'), true);
      assert.equal(isValidColorNotation('color(srgb 100 100 100 / 500%)'), true);
    });
  });

  describe('Whitespace-free separators (token boundaries)', () => {
    it('validates channels separated only by a percent sign', () => {
      assert.equal(isValidColorNotation('color(srgb 1%2%3%)'), true);
    });

    it('validates a slash-separated alpha directly after the last channel', () => {
      assert.equal(isValidColorNotation('color(srgb 1%2%3%/0.5)'), true);
    });

    it('validates a percent sign directly followed by a number, sign or decimal point', () => {
      assert.equal(isValidColorNotation('color(srgb 1%2 3)'), true);
      assert.equal(isValidColorNotation('color(srgb 1%-2%-3%)'), true);
    });

    it('validates a percent sign directly followed by none', () => {
      assert.equal(isValidColorNotation('color(srgb 1%none 3%)'), true);
    });

    it('validates a color space name directly followed by a sign or decimal point', () => {
      assert.equal(isValidColorNotation('color(srgb.5 .5 .5)'), true);
      assert.equal(isValidColorNotation('color(srgb+1 2 3)'), true);
      assert.equal(isValidColorNotation('color(srgb-linear.5 .5 .5)'), true);
      assert.equal(isValidColorNotation('color(display-p3-linear.5 .5 .5)'), true);
    });

    it('rejects glued tokens that merge into a single token', () => {
      assert.equal(isValidColorNotation('color(srgb1 2 3)'), false);
      assert.equal(isValidColorNotation('color(srgb-1 2 3)'), false);
      assert.equal(isValidColorNotation('color(srgb1%2%3%)'), false);
      assert.equal(isValidColorNotation('color(xyz-d50-1 2 3)'), false);
      assert.equal(isValidColorNotation('color(display-p3-1 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1%%2%3%)'), false);
    });

    it('rejects glued input that still violates the grammar', () => {
      assert.equal(isValidColorNotation('color(srgb 1%2%3%4%)'), false);
      assert.equal(isValidColorNotation('color(srgb 1%2%3%//0.5)'), false);
      assert.equal(isValidColorNotation('color(srgb,1%2%3%)'), false);
      assert.equal(isValidColorNotation('color(srgb 1%,2%,3%)'), false);
    });
  });

  describe('Invalid Syntax (Rejections)', () => {
    it('rejects comma-separated arguments', () => {
      assert.equal(isValidColorNotation('color(srgb, 1, 0, 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1, 0, 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 0.5, 0.2)'), false);
    });

    it('rejects incomplete functions', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0)'), false);
      assert.equal(isValidColorNotation('color(srgb)'), false);
      assert.equal(isValidColorNotation('color()'), false);
    });

    it('rejects unsupported or missing color spaces', () => {
      assert.equal(isValidColorNotation('color(unknown-space 1 0 0)'), false);
      assert.equal(isValidColorNotation('color(1 0 0)'), false);
      assert.equal(isValidColorNotation('color(cmyk 1 0 0 0)'), false);
    });

    it('rejects invalid parameter counts', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 0 / 0.5)'), false);
    });

    it('rejects invalid alpha syntax', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0 /)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 0.5)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 0.5 / 0.2)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / / 0.5)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / /)'), false);
      assert.equal(isValidColorNotation(String.raw`color(srgb 1 0 0 \ 0.5)`), false);
    });

    it('rejects invalid values and units', () => {
      assert.equal(isValidColorNotation('color(srgb 1px 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0deg)'), false);
      assert.equal(isValidColorNotation('color(srgb red 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 50px)'), false);
      assert.equal(isValidColorNotation('color(srgb NaN 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb null 0 0)'), false);
    });

    it('rejects incorrect function names', () => {
      assert.equal(isValidColorNotation('rgb(255, 0, 0)'), false);
      assert.equal(isValidColorNotation('colors(srgb 1 0 0)'), false);
      assert.equal(isValidColorNotation('colour(srgb 1 0 0)'), false);
      assert.equal(isValidColorNotation('color (srgb 1 0 0)'), false);
    });

    it('rejects invalid number formats', () => {
      assert.equal(isValidColorNotation('color(srgb 0.5.5 0 0)'), false);
    });

    it('rejects extra text surrounding valid color()', () => {
      assert.equal(isValidColorNotation('color(srgb 1 0 0) extra'), false);
      assert.equal(isValidColorNotation('extra color(srgb 1 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / 1)b(7)'), false);
    });

    it('rejects malformed none usage', () => {
      assert.equal(isValidColorNotation('color(srgb none% 0 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 none% 0)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 none%)'), false);
      assert.equal(isValidColorNotation('color(srgb 1 0 0 / none%)'), false);
    });

    it('rejects Unicode look-alikes of valid color space names', () => {
      const { LONG_S, DOTLESS_I } = CHARS.LOOKALIKES;

      assert.equal(isValidColorNotation(`color(${LONG_S}rgb 1 0 0)`), false);
      assert.equal(isValidColorNotation(`color(di${LONG_S}play-p3 1 0 0)`), false);
      assert.equal(isValidColorNotation(`color(d${DOTLESS_I}splay-p3 1 0 0)`), false);
    });

    it('rejects non-CSS whitespace characters', () => {
      const { NO_BREAK_SPACE, LINE_SEPARATOR, IDEOGRAPHIC_SPACE, BYTE_ORDER_MARK } = CHARS.PRESERVED_WHITESPACE;

      assert.equal(
        isValidColorNotation(`color(srgb${NO_BREAK_SPACE}1${NO_BREAK_SPACE}0${NO_BREAK_SPACE}0)`),
        false
      );
      assert.equal(isValidColorNotation('color(srgb\v1\v0\v0)'), false);
      assert.equal(
        isValidColorNotation(`color(srgb${LINE_SEPARATOR}1${LINE_SEPARATOR}0${LINE_SEPARATOR}0)`),
        false
      );
      assert.equal(
        isValidColorNotation(`color(srgb${IDEOGRAPHIC_SPACE}1${IDEOGRAPHIC_SPACE}0${IDEOGRAPHIC_SPACE}0)`),
        false
      );
      assert.equal(isValidColorNotation(`${NO_BREAK_SPACE}color(srgb 1 0 0)`), false);
      assert.equal(isValidColorNotation(`color(srgb 1 0 0)${NO_BREAK_SPACE}`), false);
      assert.equal(isValidColorNotation(`color(srgb 1 0 0${NO_BREAK_SPACE}/ 0.5)`), false);
      assert.equal(isValidColorNotation(`color(${BYTE_ORDER_MARK}srgb 1 0 0)`), false);
    });
  });
});
