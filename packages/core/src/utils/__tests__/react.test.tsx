// @ts-ignore no types
import { describe, expect, test } from "bun:test";
import { Children, isValidElement } from "react";
import { Button } from "../../Button";
import { createPortal } from "react-dom";
import { isReactElement } from "../reactUtils";

const children = Array.from({ length: 10 }).map((d, index) => {
  switch (index) {
    case 0:
      return 123;
    case 1:
      return "abc";
    case 2:
      return true;
    case 3:
      return null;
    case 4:
      return <button>btn</button>;
    default:
      return d as React.ReactNode;
  }
});

describe("passkey tests", () => {
  /** jest 或 bun 的功能 */
  // beforeAll(async () => {
  //   // 所有test前执行一次
  // });
  // beforeEach(async () => {
  //   // 每一个test前执行
  // });
  // afterEach(async () => {
  //   // 每一个test后执行
  // });
  // afterAll(async () => {
  //   // 所有test后执行一次
  // });
  test("测试isReactElement", async () => {
    /* valid React elements are:
     * - Values produced by writing a JSX tag
     * - Values produced by calling createElement
     * Any other values, such as strings, numbers, boolean, arbitrary objects, arrays, portals created with createPortal are not React elements.
     */
    expect(isReactElement(null)).toEqual(false); // false
    expect(isReactElement(undefined)).toEqual(false); // false
    expect(isReactElement(25)).toEqual(false); // false
    expect(isReactElement(25n)).toEqual(false); // false
    expect(isReactElement(true)).toEqual(false); // false
    expect(isReactElement("Hello")).toEqual(false); // false
    expect(isReactElement({ age: 42 })).toEqual(false); // false
    expect(isReactElement([<div />, <div />])).toEqual(false); // false
    expect(isReactElement(Button)).toEqual(false); // false
    // expect(isValidElement(createPortal(<div />, document.body))).toEqual(false); // false
    expect(isReactElement(<></>)).toEqual(false); // false
  });
  test("测试isValidElement", async () => {
    /* valid React elements are:
     * - Values produced by writing a JSX tag
     * - Values produced by calling createElement
     * Any other values, such as strings, numbers, boolean, arbitrary objects, arrays, portals created with createPortal are not React elements.
     */
    expect(isValidElement(null)).toEqual(false); // false
    expect(isValidElement(undefined)).toEqual(false); // false
    expect(isValidElement(25)).toEqual(false); // false
    expect(isValidElement(25n)).toEqual(false); // false
    expect(isValidElement(true)).toEqual(false); // false
    expect(isValidElement("Hello")).toEqual(false); // false
    expect(isValidElement({ age: 42 })).toEqual(false); // false
    expect(isValidElement([<div />, <div />])).toEqual(false); // false
    expect(isValidElement(Button)).toEqual(false); // false
    // expect(isValidElement(createPortal(<div />, document.body))).toEqual(false); // false
    expect(isValidElement(<></>)).toEqual(true); // true
  });
  test("测试Children.map", async () => {
    // Children.map迭代时会迭代每一个项, 但boolean,null,undefined的值迭代前都会被转换为null
    // Children.map的返回值会排除掉映射后为null和undefined的项后的剩余项.
    const mapped = Children.map(children, (d) => {
      console.log(d);
      // return d === null ? true : d;
      return d;
    });
    console.log(mapped);
    // expect().toEqual();
  });

  test("测试Children.toArray", async () => {
    // Children.toArray返回值会排除掉null和undefined以及Booleans的项后的剩余项.
    const mapped = Children.toArray(children);
    console.log(mapped);
    // expect().toEqual();
  });

  test("测试Children.count", async () => {
    // Children.count返回值包含所有项, 不会忽略任何项.
    const count = Children.count(children);
    console.log(count);
    // expect().toEqual();
  });
});
