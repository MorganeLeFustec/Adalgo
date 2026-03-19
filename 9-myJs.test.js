import {suite, test, expect} from "vitest";
import {myIncludes, myJoin, myObjectKeys, myObjectEntries, myIndexOf, myStartsWith, myRepeat} from "./9-myJs";

suite("myJs", () => {
    test("myIncludes", () => {
        expect(myIncludes(["a", "b", "c"], "b")).toBe(true);
        expect(myIncludes(["a", "b", "c"], "d")).toBe(false);
        expect(myIncludes([], "a")).toBe(false);
        expect(myIncludes(["hello"], "hello")).toBe(true);
        expect(myIncludes(["1", "2", "3"], "2")).toBe(true);
    });

    test("myIndexOf", () => {
        expect(myIndexOf(["un","deux","trois"],"trois")).toBe(2);
        expect(myIndexOf(["un","deux","trois"],"quatre")).toBe(-1);
        expect(myIndexOf(["1","2","3"],"4")).toBe(-1);
    })


    test("myStartsWith", ()=>{
        expect(myStartsWith("bonjour","bon")).toBe(true);
        expect(myStartsWith("bonjour","jour")).toBe(false);
        expect(myStartsWith("hello","1")).toBe(false);
    })

    test("myRepeat", () => {
        expect(myRepeat("ha",3)).toBe("hahaha");
        expect(myRepeat("x",0)).toBe("");
        expect(myRepeat("1",4)).toBe("1111");
    })

    test("myJoin", () => {
        expect(myJoin(["a", "b", "c"], "-")).toBe("a-b-c");
        expect(myJoin(["hello", "world"], " ")).toBe("hello world");
        expect(myJoin([], ",")).toBe("");
        expect(myJoin(["x"], ",")).toBe("x");
        expect(myJoin(["", ""], ",")).toBe(",");
    });

    test("myObjectKeys", () => {
        expect(myObjectKeys({a: 1, b: 2})).toEqual(["a", "b"]);
        expect(myObjectKeys({})).toEqual([]);
        expect(myObjectKeys({x: undefined, y: null})).toEqual(["x", "y"]);
    });

    test("myObjectEntries", ()=>{
        expect(myObjectEntries({a: 1, b: 2})).toEqual([["a", 1], ["b", 2]]);
        expect(myObjectEntries({a: 1, b: 2, c: 3,d: 4})).toEqual([["a", 1], ["b", 2],["c", 3], ["d", 4]]);
        expect(myObjectEntries({name: "Morgane", age: 31, profession: "princesse"})).toEqual([["name", "Morgane"], ["age", 31], ["profession", "princesse"]]);
    })
});