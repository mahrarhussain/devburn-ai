import { motion } from 'framer-motion'

const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      repeat: Infinity,
      duration: 1.2,
      ease: 'linear'
    }
  }
}

type LoaderProps = {
  label?: string
}

export function Loader({ label = 'Loading...' }: LoaderProps) {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-5 text-center">
      <motion.div
        variants={spinnerVariants}
        animate="animate"
        className="h-16 w-16 rounded-full border-4 border-white/20 border-t-indigo-400"
      />
      <p className="text-sm text-indigo-100/80">{label}</p>
    </div>
  )
}
