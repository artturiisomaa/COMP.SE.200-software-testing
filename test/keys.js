import keys from "../tested/src/keys.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 1 | keys", () => {
    it("Documented usage", () => {
        function Foo() {
            this.a = 1
            this.b = 2
        }
        Foo.prototype.c = 3

        expect(keys(new Foo)).to.deep.equal(['a', 'b'])
    })
    it("Documented usage with hi string", () => {
        expect(keys('hi')).to.deep.equal(['0', '1'])
    })
    it("Possibly user data keys", () => {
        let user = {
            name: "test",
            address: "Test street 5",
            age: 50,
        }
        expect(keys(user)).to.deep.equal(['name', 'address', 'age'])
    })
    it("Array test", () => {
        expect(keys([1, 2])).to.deep.equal(['0', '1'])
    })
    it("Empty list test", () => {
        expect(keys([])).to.deep.equal([])
    })
    it("Null test", () => {
        expect(keys(null)).to.deep.equal([])
    })
    it("Undefined test", () => {
        expect(keys(undefined)).to.deep.equal([])
    })
    it("Number test", () => {
        expect(keys(123)).to.deep.equal([])
    })
    it("Bool test", () => {
        expect(keys(true)).to.deep.equal([])
    })
    it("Empty string test", () => {
        expect(keys('')).to.deep.equal([])
    })
})