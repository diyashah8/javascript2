// try {
//     console.log(age);
// } catch (err) {
//     console.log(err.name)
//     console.log(err.msg)
// }
// const a = 2 * 4
// console.log('Important', a);

// try {
//     const res = prompt('are you a robot?');
//     if (res === 'y') {
//         throw new reportError('diya')
//     }
// } catch (error) {
//     console.log(error)

// }


try {
    console.log('before the error')
    // const age = 12
    console.log(age);
    console.log('after tha error')
} catch (err) {
    console.log(err.name)
    console.log(err.msg)
} finally {
    console.log('from fainally');
}
const a = 2 * 4
console.log('Important', a);
