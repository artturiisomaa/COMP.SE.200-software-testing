import eq from "../tested/src/eq.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 1 | eq", () => {
    it("Compare two equal numbers", () => {
        const number = 3
        expect(eq(number, number)).to.equal(true)
    })

    it("Compare two unequal numbers", () => {
        const number1 = 3
        const number2 = 4
        expect(eq(number1, number2)).to.equal(false)
    })

    it("Compare two equal bigint", () => {
        const bigInt = 12345678901234567890n
        expect(eq(bigInt, bigInt)).to.equal(true)
    })

    it("Compare two unequal bigint", () => {
        const bigInt1 = 12345678901234567890n
        const bigInt2 = 12345678901234567891n
        expect(eq(bigInt1, bigInt2)).to.equal(false)
    })

    it("Compare two equal strings", () => {
        const string = '3'
        expect(eq(string, string)).to.equal(true)
    })

    it("Compare two unequal strings", () => {
        const string1 = '3'
        const string2 = '4'
        expect(eq(string1, string2)).to.equal(false)
    })

    it("Compare two equal booleans", () => {
        const boolean = true
        expect(eq(boolean, boolean)).to.equal(true)
    })

    it("Compare two unequal booleans", () => {
        const boolean1 = true
        const boolean2 = false
        expect(eq(boolean1, boolean2)).to.equal(false)
    })

    it("Compare two equal undefined", () => {
        const undefinedValue = undefined
        expect(eq(undefinedValue, undefinedValue)).to.equal(true)
    })
    
    it("Compare two equal null", () => {
        const nullValue = null
        expect(eq(nullValue, nullValue)).to.equal(true)
    })

    it("Compare two equal symbols", () => {
        const symbol = Symbol('3')
        expect(eq(symbol, symbol)).to.equal(true)
    })

    it("Compare two unequal symbols", () => {
        const symbol1 = Symbol('3')
        const symbol2 = Symbol('4')
        expect(eq(symbol1, symbol2)).to.equal(false)
    })

    it("Compare two equal objects", () => {
        const object = {'3': '3'}
        expect(eq(object, object)).to.equal(true)
    })

    it("Compare two unequal objects", () => {
        const object1 = {'3': '3'}
        const object2 = {'4': '4'}
        expect(eq(object1, object2)).to.equal(false)
    })

    it("Compare two NaN", () => {
        expect(eq(NaN, NaN)).to.equal(true)
    })

    it("Compare undefined and null", () => {
        const undefinedValue = undefined
        const nullValue = null
        expect(eq(undefinedValue, nullValue)).to.equal(false)
    })

    it("Compare number and string", () => {
        const number = 3
        const string = '3'
        expect(eq(number, string)).to.equal(false)
    })

    it("Compare boolean and string", () => {
        const boolean = true
        const string = 'true'
        expect(eq(boolean, string)).to.equal(false)
    })

    it("Compare NaN and number", () => {
        const number = 3
        expect(eq(NaN, number)).to.equal(false)
    })
})