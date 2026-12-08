import toNumber from "../tested/src/toNumber.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 2 | toNumber", () => {
    it("Normal input with plain number", () => {
        expect(toNumber(3)).to.equal(3)
    })

    it("Negative number input", () => {
        expect(toNumber(-30)).to.equal(-30)
    })

    it("Decimal input", () => {
        expect(toNumber(3.14)).to.equal(3.14)
    })

    it("Minimum value input", () => {
        expect(toNumber(Number.MIN_VALUE)).to.equal(5e-324)
    })

    it("Infinity input", () => {
        expect(toNumber(Infinity)).to.equal(Infinity)
    })

    it("String input", () => {
        expect(toNumber('3.2')).to.equal(3.2)
    })

    it("Null input", () => {
        expect(toNumber(null)).to.equal(0)
    })

    it("Symbol input", () => {
        expect(toNumber('#')).to.be.NaN
    })

    it("Object input", () => {
        expect(toNumber({})).to.be.NaN
    })

    it("Number object input", () => {
        expect(toNumber(new Number(3))).to.equal(3)
    })

    it("Boolean input", () => {
        expect(toNumber(true)).to.equal(1)
    })

    it("Non-trimmed string input", () => {
        expect(toNumber(' 3.2 ')).to.equal(3.2)
    })

    it("Legal binary string input", () => {
        expect(toNumber('0b1')).to.equal(1)
    })

    it("Illegal binary string input", () => {
        expect(toNumber('0b2')).to.be.NaN
    })

    it("Legal octal string input", () => {
        expect(toNumber('0o1')).to.equal(1)
    })

    it("Illegal octal string input", () => {
        expect(toNumber('0o8')).to.be.NaN
    })

    it("Legal hexadecimal string input", () => {
        expect(toNumber('0x1')).to.equal(1)
    })

    it("Illegal hexadecimal string input", () => {
        expect(toNumber('0xG')).to.be.NaN
    })
})