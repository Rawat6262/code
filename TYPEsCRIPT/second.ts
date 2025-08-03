// type user = string[];
type user = (string| number)[];
type u = [string,number]
let a :u = ['',4]
// interface userr  : 
let ee: user = [33,'ee']
console.log(ee[0])
// union  
let newst : number|string | boolean[]= [];
// type 
type userer = (string|number|[])[];
let strrr :userer = [33.3,'3',[]]

// tuple
let str : [string,number,boolean] = ['e',3,true]

// interface
interface userrr {
  name :string,
  lastname:number,
  fun(): void
}

let obj :userrr = {
  name:'himanshu',
  lastname:3,
  fun:()=>{
    console.log(3)
  }
}

// generise

function fun<T>(arg:T):T{
  return arg;
}