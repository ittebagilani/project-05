import gsap from "gsap"

gsap.from(".letter", {
    duration: 0.8,
    y: -20,
    opacity: 0,
    ease: "power4.inOut",
    stagger: 0.1
})

gsap.to(".top-left, .top-right", {
    duration: 2,
    top: 0,
    delay: 1,
    ease: "power4.inOut"
})

gsap.to(".bottom-right", {
    duration: 2,
    bottom: 0,
    delay: 1,
    ease: "power4.inOut"
})

gsap.to(".top-left", {
    duration: 2,
    left: 0,
    delay: 3,
    ease: "power4.inOut"
})

gsap.to(".top-right", {
    duration: 2,
    right: 0,
    delay: 3,
    ease: "power4.inOut"
})

gsap.to(".bottom-right", {
    duration: 2,
    right: 0,
    delay: 3,
    ease: "power4.inOut"
})

gsap.to(".block-left", {
    duration: 2,
    left: "-50%",
    delay: 3,
    ease: "power4.inOut"
})

gsap.to(".block-right", {
    duration: 2,
    right: "-50%",
    delay: 3,
    ease: "power4.inOut"
})