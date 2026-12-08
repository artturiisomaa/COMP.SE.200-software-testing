import slice from "../tested/src/slice.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 2 | Slice", () => {
    it("Documentation example for slice", () => {
        expect(slice([1, 2, 3, 4], 2)).to.deep.equal([3, 4])
    })
    it("Slice of array with zero", () => {
        expect(slice([1, 2, 3, 4], 0)).to.deep.equal([1, 2, 3, 4])
    })
    it("Slicing empty array", () => {
        expect(slice([], 3)).to.deep.equal([])
    })
    it("Slicing with negative", () => {
        expect(slice([1, 2, 3, 4, 5], -2)).to.deep.equal([4, 5])
    })
    it("Slicing with start and end", () => {
        expect(slice([1, 2, 3, 4, 5], 1, 3)).to.deep.equal([2, 3])
    })
    it("Slicing with invalid offsets should give empty", () => {
        expect(slice([1, 2, 3, 4, 5], -9999, -9999)).to.deep.equal([])
    })
    it("Slicing with arrays should give empty array", () => {
        expect(slice([1, 2, 3, 4, 5], [1, 2])).to.deep.equal([])
    })
    it("Slicing should not consider ascii characters as numbers", () => {
        expect(slice([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35], '!')).to.deep.equal([])
    })
    it("Slicing from array of arrays", () => {
        expect(slice([[1, 2, 3], [1, 2], [4, 5, 6]], 1, 2)).to.deep.equal([[1, 2]])
    })
    it("Slicing from array of maps", () => {
        expect(slice([{1: 2, 2: 4, 3: 5}, {4: 5, 6: 7, 1: 2}, {5: 6, 7: 8, 1:1}], 1, 2)).to.deep.equal([{4: 5, 6: 7, 1: 2}])
    })
})