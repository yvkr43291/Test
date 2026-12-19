let map = new Map(
    [
        ['name','krishna'],
        ['age', 20]
    ]
);

console.log(map);

console.log(map.keys());
console.log(map.entries());
console.log(map.values());

for(let key of map.keys())
{
    console.log(key, map.get(key));
    
}

for(let [k,v] of map.entries()) {
    console.log([k,v]);
    
}

console.log(map.has('asddsa'));
