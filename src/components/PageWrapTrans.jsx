import { motion } from "framer-motion";

const pageVariants = {
  initial: {
    opacity: 0,
    filter: "blur(1px)",
  },
  animate: {
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.33, 1, 0.68, 1], 
    },
  },
  exit: {
    opacity: 0,
    filter: "blur(1px)",
    transition: {
      duration: 0.2,
      ease: [0.33, 1, 0.68, 1],
    },
  },
};

const pageTransition = { duration: 0.3 };


function PageWrapTrans({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

export default PageWrapTrans