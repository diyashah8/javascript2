let img_array = ['images/a.jpg', 'images/b.jpg', "images/c.jpg", "images/d.jpg", "images/e.jpg"]

//array length
let array_length = img_array.length

//initial index value
let i = 0

//accessing image
const sliderImg = document.getElementById('image')
const nextBtn = document.querySelector('.right')
const prevBtn = document.querySelector('.left')

function slider() {
    i++
    sliderImg.src = img_array[i]
}

nextBtn.addEventListener('click', slider)

