// Fizz Buzz 100 Números

// 3 6 9 12 ... fizz
// 5 10 15 20 ... buzz
// 15 30 35 ... FIZZBUZZ

for(let i = 0; i < 100; i++){
	if(i % 3 == 0)console.log(`fizz ${i}`);
	if(i % 5 == 0)console.log(`buzz ${i}`);
	if(i % 5 == 0 && i % 3 == 0)console.log(`FIZZBUZZ ${i}`);
	console.log(`----------`);
}

