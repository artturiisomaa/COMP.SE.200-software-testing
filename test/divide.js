import divide from "../tested/src/divide.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 2 | Divide", () => {
    it("Input with two different numbers", () => {
        expect(divide(6, 4)).to.equal(1.5)
    })

    it("Input with two same integers", () => {
        expect(divide(4, 4)).to.equal(1)
    })

    it("Division causing non dividable number", () => {
        expect(divide(1, 3)).to.closeTo(0.333, 0.01)
    })

    it("Dividing by 0", () => {
        expect(divide(5, 0)).to.equal(Infinity)
    })

    it("Dividend being 0", () => {
        expect(divide(0, 5)).to.equal(0)
    })

    it("Dividend using decimals", () => {
        expect(divide(5/3, 2/3)).to.equal(5/2)
    })
})