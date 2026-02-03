//interface: 객체 표현.
//이 자체가 public을 의미하기 때문에, private/protected 속성 사용 불가
interface Obj {
    name: string;
    getName(): string;
}
const obj: Obj = {
    name: "hello",
    getName() {
        return this.name;
    },
    // type: 'abc', //추가 속성 불가능
};

function main(obj: Obj) {}
const obj1 = {
    name: "hello",
    type: "abc",
    getName() {
        return this.name;
    },
};
main(obj); //외부 변수를 사용하면 추가 속성을 써도 문제가 없음.
// => 잉여 속성 검사: 객체 리터럴은 하지만 변수는 안함.

//=> interface를 쓰면서 private/protected 를 쓰려면 추상 class 사용.
abstract class AC {
    private name: string;
    public hello: string;
    constructor(name: string, hello: string) {
        this.name = name;
        this.hello = hello;
    }
}
// const ac: AC = {
//     hello: "world", //public 속성만 있으면 사용 가능
//     // name: "jellyfish", //name은 private 이기 때문에 추가 불가능.
// };

abstract class AC2 {
    public hello: string;
    constructor(hello: string) {
        this.hello = hello;
    }
}
interface AC3 {
    hello: string;
}
//typescript 의 특징: new ~ 로 생성하는게 아님.
//class가 아니라, AC2 라는 객체 안에 hello 라는 속성이 있다고 생각함.
const ac2: AC2 = {
    hello: "world",
};
//객체가 class든, 객체 리터럴을 사용했든 상관없이 둘의 모양이 똑같으면 같은 타입으로 친다. = 구조적 타이핑 (structural typing) 또는 덕타이핑. 좀 더 유연한 타입.
// JAVA등에서는 명목적 타이핑 (nominal typing). 반드시 같은 class여야 함.
// => AC2, AC3 은 같은 타입임.
// abstract class는 interface와 같이 타입을 정의하면서 로직을 넣을 수 있음.
function main2(obj: AC2) {}
main2({ hello: "jellyfish" });

//interface: 주로 행동
interface Runnable {
    run(): void;
}
interface Walkable {
    walk(): void;
}
//class는 interface 여러개를 implement 해서 다중 구현이 가능
class AA implements Runnable, Walkable {
    run() {}
    walk() {}
}
//abstract class는 1개만 상속 가능. JS/TS는 1개의 class만 상속 가능한 단일 상속 언어.
abstract class ACC {}
// class BB extends AC2, ACC{} //불가능

//js에는 interface가 없기 때문에 변환되면 아예 사라져버리지만, abstract class는 abstract만 빼고 그대로 남아있음.
//다중상속의 경우 인터페이스를 사용할 수밖에 없기 때문에, 컴파일된 것을 보면... =>  에러를 던지는 인터페이스 대용 클래스를 생성, 중간다리 클래스 생성해서 하나씩 상속한다. 

// * 참고
//A와 B는 완전 같은 거. public, private, protected 다 똑같음.
abstract class A {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
}
abstract class B {
    constructor(public name: string) {}
}
