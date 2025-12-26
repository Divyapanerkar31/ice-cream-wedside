// Register plugin
gsap.registerPlugin(ScrollTrigger);

// MatchMedia for responsiveness
let mm = gsap.matchMedia();

/* =====================================
   DESKTOP ANIMATIONS (min-width: 769px)
   ===================================== */
mm.add("(min-width: 769px)", () => {

  // Section 1
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#s1",
      start: "0% 80%",
      end: "50% 50%",
      scrub: true,
      // markers: true,
    }
  });

  tl.to(".hero-center-image", {
    top: "123%",
    left: "51%",
    width: "24vw",
    rotate: 0,
    ease: "none"
  });

  // Section 2
  var tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: "#s2",
      start: "0% 80%",
      end: "50% 50%",
      scrub: true,
    }
  });

  tl1.to(".hero-center-image", {
    top: "180%",
    left: "24.5%",
    width: "25vw",
    rotate: 0,
    ease: "none"
  });

  // Section 3
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: "#s3",
      start: "0% 50%",
      end: "50% 50%",
      scrub: true,
    }
  });

  tl2.to(".hero-center-image", {
    top: "240%",
    left: "27%",
    width: "25vw",
    rotate: "-51deg",
    ease: "none"
  });

});


/* =====================================
   MOBILE ANIMATIONS (max-width: 768px)
   ===================================== */
mm.add("(max-width: 768px)", () => {

  // Initial safe position for mobile
  gsap.set(".hero-center-image", {
    left: "50%",
    xPercent: -50,
    rotate: 0
  });

  // Section 1
  var tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#s1",
      start: "top 85%",
      end: "bottom 65%",
      scrub: true,
    }
  });

  tl.to(".hero-center-image", {
    top: "120%",
    width: "60vw",
    ease: "none"
  });

  // Section 2
  var tl1 = gsap.timeline({
    scrollTrigger: {
      trigger: "#s2",
      start: "top 85%",
      end: "bottom 65%",
      scrub: true,
    }
  });

  tl1.to(".hero-center-image", {
    top: "180%",
    width: "55vw",
    ease: "none"
  });

  // Section 3
  var tl2 = gsap.timeline({
    scrollTrigger: {
      trigger: "#s3",
      start: "top 85%",
      end: "bottom 65%",
      scrub: true,
    }
  });

  tl2.to(".hero-center-image", {
    top: "230%",
    width: "50vw",
    rotate: "-20deg",
    ease: "none"
  });

});
