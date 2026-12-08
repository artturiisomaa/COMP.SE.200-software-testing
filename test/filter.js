import filter from "../tested/src/filter.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 1 | Filter", () => {
    it("Documented normal input", () => {
        const users = [
        { 'user': 'barney', 'active': true },
        { 'user': 'fred',   'active': false }
        ]
        
        const users_active = [
        { 'user': 'barney', 'active': true }
        ]

        expect(filter(users, ({active}) => active)).to.deep.equal(users_active)
    })

    it("Documented normal input inverse", () => {
        const users = [
        { 'user': 'barney', 'active': true },
        { 'user': 'fred',   'active': false }
        ]
        
        const users_active = [
        { 'user': 'fred', 'active': false }
        ]

        expect(filter(users, ({active}) => !active)).to.deep.equal(users_active)
    })

    it("Documented normal input string search", () => {
        const users = [
        { 'user': 'barney', 'active': true },
        { 'user': 'fred',   'active': false }
        ]
        
        const users_active = [
        { 'user': 'barney', 'active': true }
        ]

        expect(filter(users, ({user}) => user === 'barney')).to.deep.equal(users_active)
    })

    it("No results found", () => {
        const users = [
        { 'user': 'barney', 'active': true },
        { 'user': 'fred',   'active': false }
        ]

        expect(filter(users, ({user}) => user === 'test')).to.equal([])
    })
})