import get from "../tested/src/get.js"
import {expect} from "chai"
import { describe, it } from "node:test"

describe("Phase 1 | get", () => {
    it("Normal input without default value", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, 'a[0].b.c')).to.equal(3)
    })

    it("Normal input with default value", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, 'a[0].b.c', 'default')).to.equal(3)
    })

    it("Default value and path does not exist", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, 'a.b.c', 'default')).to.equal('default')
    })

    it("No default value and path does not exist", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, 'a.b.c')).to.equal(undefined)
    })

    it("Empty object and default value", () => {
        const object = {}
        expect(get(object, 'a.b.c', 'default')).to.equal('default')
    })

    it("Empty object and no default value", () => {
        const object = {}
        expect(get(object, 'a.b.c')).to.equal(undefined)
    })

    it("Null object and default value", () => {
        const object = null
        expect(get(object, 'a.b.c', 'default')).to.equal('default')
    })

    it("No paths and default value", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, undefined, 'default')).to.equal('default')
    })

    it("Correct path is an array and default value", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, ['a', '0', 'b', 'c'], 'default')).to.equal(3)
    })

    it("Incorrect path is an array and default value", () => {
        const object = { 'a': [{ 'b': { 'c': 3 } }] }
        expect(get(object, ['a', '1', 'b', 'c'], 'default')).to.equal('default')
    })
})