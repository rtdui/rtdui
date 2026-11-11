import { fakerZH_CN as fakerCN, fakerEN_US as fakerEN } from "@faker-js/faker";

export interface User {
  /**
   * 用户标识
   */
  userId: number | string;
  /**
   * 登录的账号
   */
  account: string;
  /**
   * 用户姓名
   */
  userName: string;
  /**
   * 用户所在组织
   */
  orgId?: number | string;
  /**
   * 访问令牌
   */
  token?: string;
}

export interface Person {
  id?: string;
  fullName: string; // 中文姓名
  gender: "男" | "女" | "";
  age: number | "";
  birthdate: Date | "";
  deposit: number | "";
  subRows?: Person[];
}

export const newPerson = (id?: string): Person => {
  // 该值是本地化了的, 在中文下为: "男"或"女"
  const sex = fakerCN.person.sex() as "男" | "女";
  return {
    id: id ?? fakerCN.string.numeric({ length: 8, allowLeadingZeros: false }),
    fullName: fakerCN.person.fullName({
      sex: sex === "男" ? "male" : "female",
    }),
    gender: sex,
    age: fakerCN.number.int({ min: 25, max: 35 }),
    deposit: fakerCN.number.float({
      max: 5000000,
      fractionDigits: 2,
    }),
    birthdate: fakerCN.date.birthdate(),
  };
};

export const newEmptyPerson = (id: string): Person => {
  return {
    id,
    fullName: "",
    gender: "",
    age: "",
    deposit: "",
    birthdate: "",
  };
};

/**
 * 创建分成数据, 第一个参数表示第一层的数量,第二个参数表示第二层的数量, 依此类推.
 * @param lens
 * @returns
 */
export function makePersonData(...lens: number[]) {
  let id = 0;
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth]!;
    return Array.from({ length: len }).map((d, index): Person => ({
      ...newPerson((++id).toString()),
      subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
    }));
  };

  return makeDataLevel();
}

export interface Datum {
  id?: string | number;
  int: number;
  float: number;
  stringNumber: string;
  percent: number;
  enum: string;
  boolean: boolean;
  date: Date;
  subRows?: Datum[];
}

export const newDatum = (id?: number): Datum => {
  return {
    id: id ?? fakerCN.string.numeric({ length: 8, allowLeadingZeros: false }),
    int: fakerCN.number.int(),
    float: fakerCN.number.float({
      max: 5000000,
      fractionDigits: 2,
    }),
    stringNumber: fakerCN.number
      .float({
        max: 5000000,
        fractionDigits: 2,
      })
      .toString(),
    percent: fakerCN.number.float({
      min: 0,
      max: 1,
      fractionDigits: 4,
    }),
    enum: fakerCN.helpers.arrayElement(["m", "f"]),
    boolean: fakerCN.datatype.boolean(),
    date: fakerCN.date.anytime(),
  };
};

/**
 * 创建分成数据, 第一个参数表示第一层的数量,第二个参数表示第二层的数量, 依此类推.
 * @param lens
 * @returns
 */
export function makeDatumData(...lens: number[]) {
  let id = 0;
  const makeDataLevel = (depth = 0) => {
    const len = lens[depth]!;
    return Array.from({ length: len }).map((d, index): Datum => ({
      ...newDatum(++id),
      subRows: lens[depth + 1] ? makeDataLevel(depth + 1) : undefined,
    }));
  };

  return makeDataLevel();
}

/**
 * 创建分成数据, 第一个参数表示第一层的数量,第二个参数表示第二层的数量, 依此类推.
 * @param lens
 * @returns
 */
export function makeFoodData(length: number, category: "fruit" | "meat") {
  return fakerEN.helpers
    .uniqueArray(fakerEN.definitions.food[category], length)
    .map((d) => ({
      value: d,
      label: d.charAt(0).toUpperCase() + d.slice(1),
      disabled: fakerEN.datatype.boolean(0.1),
    }));
}
