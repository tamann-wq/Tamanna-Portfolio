import { Children } from 'react';
import { motion as Motion } from 'motion/react';

const list = { shown: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const item = {
    hidden: { opacity: 0, y: 36 },
    shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

const Section = ({ id, className = '', children }) => (
    <section className={`panel ${className}`} id={id}>
        <Motion.div className="panel-text" variants={list} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.1 }}>
            {Children.toArray(children).map((child) => (
                <Motion.div key={child.key} variants={item}>{child}</Motion.div>
            ))}
        </Motion.div>
    </section>
);

export default Section;
