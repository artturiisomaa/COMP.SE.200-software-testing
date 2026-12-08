import at from "../tested/src/at.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 1 | At", () => {
    it("Normal input", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }, 4] }
        expect(at(object, ['a[0].b.c', 'a[1]'])).to.deep.equal([3, 4])
    })

    it("Non-existing array index", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }, 4] }
        expect(at(object, ['a[0].b.c', 'a[2]'])).to.deep.equal([3, undefined])
    })

    it("Empty object with path", () => {
        const object = {}
        expect(at(object, ['a'])).to.deep.equal([undefined])
    })

    it("Paths not inside array", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }, 4] }
        expect(at(object, 'a[0].b.c', 'a[1]')).to.deep.equal([3, 4])
    })

    it("Paths inside two nested arrays", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }, 4] } 
        expect(at(object, [['a[0].b.c', 'a[1]']])).to.deep.equal([undefined])
    })

    it("No paths", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }, 4] }
        expect(at(object)).to.deep.equal([])
    })

    it("Null object", () => {
        const object = null
        expect(at(object, ['a'])).to.deep.equal([undefined])
    })
})

describe("Phase 2 (AI-generated tests) | At", () => {
    const object = {
    a: [{ b: { c: 3 } }, 4],
    user: {
      name: 'Ada',
      profile: {
        active: true,
      },
    },
    count: 0,
    enabled: false,
  };

  it('should retrieve values using nested property paths', () => {
    const result = at(object, 'a[0].b.c', 'a[1]');

    expect(result).to.deep.equal([3, 4]);
  });

  it('should accept multiple paths as separate arguments', () => {
    const result = at(object, 'user.name', 'user.profile.active');

    expect(result).to.deep.equal(['Ada', true]);
  });

  it('should accept an array of paths', () => {
    const result = at(object, [
      'a[0].b.c',
      'user.name',
      'count',
    ]);

    expect(result).to.deep.equal([3, 'Ada', 0]);
  });

  it('should accept a combination of individual and array paths', () => {
    const result = at(
      object,
      'a[0].b.c',
      ['a[1]', 'user.name'],
    );

    expect(result).to.deep.equal([3, 4, 'Ada']);
  });

  it('should return undefined for paths that do not exist', () => {
    const result = at(object, 'missing', 'user.email');

    expect(result).to.deep.equal([undefined, undefined]);
  });

  it('should preserve the order of requested paths', () => {
    const result = at(object, 'user.name', 'a[1]', 'count');

    expect(result).to.deep.equal(['Ada', 4, 0]);
  });

  it('should return an empty array when no paths are provided', () => {
    const result = at(object);

    expect(result).to.deep.equal([]);
  });

  it('should return undefined values when the object is null', () => {
    const result = at(null, 'a', 'b');

    expect(result).to.deep.equal([undefined, undefined]);
  });

  it('should return undefined values when the object is undefined', () => {
    const result = at(undefined, 'a');

    expect(result).to.deep.equal([undefined]);
  });

  it('should correctly retrieve falsy property values', () => {
    const result = at(object, 'count', 'enabled');

    expect(result).to.deep.equal([0, false]);
  });
})