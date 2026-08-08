window.addEventListener("load", () => {

const tl = gsap.timeline();

tl.from(".hero-content",{
    x:-80,
    opacity:0,
    duration:1
})

// Timber
.from(".plank",{
    x:-350,
    opacity:1,
    duration:1
})

// Hide timber
.to(".plank",{
    opacity:0,
    duration:.3
})

// Ruler
.from(".ruler",{
    opacity:1,
    x:-80,
    duration:.6
})

.to(".ruler",{
    x:120,
    duration:.6
})

.to(".ruler",{
    opacity:0,
    duration:.3
})

// Saw
.from(".saw",{
    opacity:1,
    scale:0,
    rotation:180,
    duration:.6
})

.to(".saw",{
    x:-180,
    duration:.7
})

.to(".saw",{
    opacity:0,
    duration:.3
})

// Saw cuts

.to(".saw",{

x:-180,

duration:.8

})

// Wood dust

.to(".dust",{

opacity:1,

stagger:.04,

x:40,

y:-25,

duration:.25

})

.to(".dust",{

opacity:0,

stagger:.03,

duration:.25

})

// Saw disappears

.to(".saw",{

opacity:0,

duration:.25

})

// Legs
.from(".left-leg",{
    y:180,
    opacity:1,
    duration:.5
})

.from(".right-leg",{
    y:180,
    opacity:1,
    duration:.5
},"-=0.3")

// Furniture reveal
.to(".hero-product",{

opacity:1,

scale:1,

duration:1

})

.to(".light-sweep",{

left:"140%",

duration:1

},"-=0.6")

.to(".hero-product",{

scale:1.03,

duration:8,

ease:"none"

},"-=1")


});