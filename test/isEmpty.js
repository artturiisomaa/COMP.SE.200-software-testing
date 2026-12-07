import isEmpty from "../tested/src/isEmpty.js"
import {expect} from "chai"

/*
 *
 * isEmpty(null)
 * // => true
 *
 * isEmpty(true)
 * // => true
 *
 * isEmpty(1)
 * // => true
 *
 * isEmpty([1, 2, 3])
 * // => false
 *
 * isEmpty('abc')
 * // => false
 *
 * isEmpty({ 'a': 1 })
 * // => false
 */
describe("Phase 1 | isEmpty", () => {
    it("isEmpty with null", () => {
        expect(isEmpty(null)).to.equal(true)
    })
    it("isEmpty with true", () => {
        expect(isEmpty(true)).to.equal(true)
    })
    it("isEmpty with 1", () => {
        expect(isEmpty(1)).to.equal(true)
    })
    it("isEmpty with list", () => {
        expect(isEmpty([1, 2, 3])).to.equal(false)
    })
    it("isEmpty with string", () => {
        expect(isEmpty('abc')).to.equal(false)
    })
    it("isEmpty with map", () => {
        expect(isEmpty({ 'a': 1 })).to.equal(false)
    })
    it("isEmpty with empty list", () => {
        expect(isEmpty([])).to.equal(true)
    })
    it("isEmpty with empty map", () => {
        expect(isEmpty({})).to.equal(true)
    })
    it("isEmpty with function", () => {
        expect(isEmpty(isEmpty)).to.equal(true)
    })
    it("isEmpty with emoji", () => {
        expect(isEmpty("😭")).to.equal(false)
    })
})