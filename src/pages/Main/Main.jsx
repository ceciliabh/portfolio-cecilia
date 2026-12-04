import { motion as Motion, useReducedMotion } from "framer-motion";
import { Navbar, Footer, Landing, About, Skills, Experience, Contacts, Projects, Services, Achievement } from '../../components'

function ScrollReveal({ children, delay = 0 }) {
    const reduceMotion = useReducedMotion()

    return (
        <Motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.12 }}
            transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </Motion.div>
    )
}

function Main() {
    return (
        <>
            <Navbar />
            <main>
                <ScrollReveal><Landing /></ScrollReveal>
                <ScrollReveal delay={0.04}><About /></ScrollReveal>
                <ScrollReveal delay={0.04}><Experience /></ScrollReveal>
                <ScrollReveal delay={0.04}><Projects /></ScrollReveal>
                <ScrollReveal delay={0.04}><Skills /></ScrollReveal>
                <ScrollReveal delay={0.04}><Services /></ScrollReveal>
                <ScrollReveal delay={0.04}><Achievement /></ScrollReveal>
                <ScrollReveal delay={0.04}><Contacts /></ScrollReveal>
            </main>
            <ScrollReveal><Footer /></ScrollReveal>
        </>
    )
}

export default Main
