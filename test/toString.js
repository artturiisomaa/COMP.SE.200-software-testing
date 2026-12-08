import toString from "../tested/src/toString.js"
import {expect} from "chai"

describe("Phase 1 | toString", () => {
    it("Normal input with plain number", () => {
        expect(toString(3)).to.equal('3')
    })

    it("Null output", () => {
        expect(toString(null)).to.equal('')
    })

    it("Already a string", () => {
        expect(toString("test")).to.equal("test")
    })

    it("Array as input", () => {
        expect(toString([1, 2, 3])).to.equal("1,2,3")
    })

    it("Special case of -0", () => {
        expect(toString(-0)).to.equal("-0")
    })

    it("Symbol as input", () => {
        expect(toString('#')).to.equal("#")
    })

    it("Symbols on array as input", () => {
        expect(toString(["#", "!", "€"])).to.equal("#,!,€")
    })
})