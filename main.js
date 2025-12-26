var tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#s1",
        start: "0% 80%",
        end: "50% 50%",
        markers: true,
        scrub: true,
       
    }
})

tl.to(".hero-center-image", {
    top: "123%",
    left: "51%",
    width: "24vw",
    rotate: "0",
})

var tl1 = gsap.timeline({
    scrollTrigger: {
        trigger: "#s2",
        start: "0% 80%",
        end: "50% 50%",
     
        scrub: true,
       
    }
})
tl1.to(".hero-center-image", {
    top: "180%",
    left: "24.5%",
    width: "25vw",
    rotate: "0",
})

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#s3",
        start: "0% 50%",
        end: "50% 50%",
     
        scrub: true,
       
    }
})
tl2.to(".hero-center-image", {
    top: "240%",
    left: "27%",
    width: "25vw",
    rotate: "-51deg",
})