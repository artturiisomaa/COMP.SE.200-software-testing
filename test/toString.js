import toString from "../tested/src/toString.js"
import {expect} from "chai"
import { describe, it } from "node:test"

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

describe("Phase 2 (AI-generated tests) | toString", () => {
    it("returns an empty string for undefined", () => {
        expect(toString(undefined)).to.equal("")
    })

    it("converts booleans to strings", () => {
        expect(toString(true)).to.equal("true")
        expect(toString(false)).to.equal("false")
    })

    it("converts positive zero to '0'", () => {
        expect(toString(0)).to.equal("0")
    })

    it("converts a JavaScript symbol to its string representation", () => {
        expect(toString(Symbol("tag"))).to.equal("Symbol(tag)")
    })

    it("converts values inside nested arrays", () => {
        const input = ["start", [-0, Symbol("tag")]]

        expect(toString(input)).to.equal("start,-0,Symbol(tag)")
    })

    it("keeps empty fields for null and undefined array entries", () => {
        expect(toString(["a", null, undefined, "b"])).to.equal("a,,,b")
    })

    it("returns an empty string for an empty array", () => {
        expect(toString([])).to.equal("")
    })

    it("uses an object's custom toString method", () => {
        const value = {toString: () => "custom"}

        expect(toString(value)).to.equal("custom")
    })
})