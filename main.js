// Task1 — удваиваем каждый элемент
const doubleValues = (arr) => {
    return arr.map((num) => {
        return num * 2;
    });
};

console.log(doubleValues([1, 2, 3]));      
console.log(doubleValues([4, 1, 1, 1, 4]));   


// Task2 
const removeEverySecond = (arr) => {
    return arr.filter((item, index) => {
        return index % 2 === 0;   
    });
};

console.log(removeEverySecond(['Привет', 'Пока', 'Снова привет'])); 
console.log(removeEverySecond([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]));    


// Task3 
const flipSigns = (arr) => {
    return arr.map((num) => {
        return num === 0 ? 0 : -num;
    });
};

console.log(flipSigns([1, 2, 3, 4, 5]));    
console.log(flipSigns([1, -2, 3, -4, 5]));  
console.log(flipSigns([]));                
console.log(flipSigns([0]));                


// Task4 
const takeFirst = (arr, count) => {
    return arr.slice(0, count);
};

console.log(takeFirst([0, 1, 2, 3, 5, 8, 13], 3)); 
console.log(takeFirst([0, 1, 2, 3, 5, 8, 13], 5)); 


// Task5 
const divisibleByIndex = (arr) => {
    return arr.filter((num, index) => {
        return index !== 0 && num % index === 0;
    });
};

console.log(divisibleByIndex([22, -6, 32, 82, 9, 25])); 
console.log(divisibleByIndex([68, -1, 1, -7, 10, 10]));
console.log(divisibleByIndex([11, -11]));               


// Task6
const stringsToNull = (arr) => {
    return arr.map((item) => {
        return typeof item === 'string' ? null : item;
    });
};

console.log(stringsToNull([4, 6, 'Ivan', 5, 'Denis ']));