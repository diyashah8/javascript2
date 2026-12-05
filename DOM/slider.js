let img_array = ['images/a.jpg', 'images/b.jpg', "images/c.jpg", "images/d.jpg", "images/e.jpg", "images/f.jpg", "images/g.jpg", "images/h.jpg", "images/i.jpg"]

//array length
let array_length = img_array.length

//initial index value
let i = 0

//accessing image
const sliderImg = document.getElementById('image')
const nextBtn = document.querySelector('.right')
const prevBtn = document.querySelector('.left')


//for next
function slider() {
    //4===4
    if (i === array_length - 1) {
        i = 0;
        sliderImg.src = img_array[i]

    }
    else {
        i++
        sliderImg.src = img_array[i]
    }
}
// // InPlace of this we can use this too
// function slider() {
//     i++
//     i = i % array_length
//     sliderImg.src = img_array[i]
// }
nextBtn.addEventListener('click', slider)

//for back
prevBtn.addEventListener('click', () => {
    i--
    if (i < 0) {
        i = array_length - 1
    }
    sliderImg.src = img_array[i]
})


let set = setInterval(slider, 1000)//slider autoplay

function stops() {
    clearInterval(set)
}
function start() {
    set = setInterval(slider, 1000)
}


