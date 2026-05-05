import { AlarmClock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

interface SplashScreenProps {
  visible: boolean;
}

export function SplashScreen({ visible }: SplashScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Radial glow */}
          <motion.div
            className="absolute w-72 h-72 rounded-full"
            style={{
              background:
                "radial-gradient(circle, oklch(0.75 0.15 190 / 0.18) 0%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.9, 0.4] }}
            transition={{
              duration: 2.2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          {/* Icon */}
          <motion.div
            className="relative z-10 w-24 h-24 rounded-3xl flex items-center justify-center shadow-elevated mb-6"
            style={{ background: "oklch(var(--accent-alarm))" }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.1,
              duration: 0.5,
              type: "spring",
              bounce: 0.4,
            }}
          >
            <AlarmClock
              className="w-12 h-12"
              style={{ color: "oklch(0.11 0 0)" }}
              strokeWidth={1.8}
            />
          </motion.div>

          {/* App name */}
          <motion.div
            className="relative z-10 text-center px-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="font-display text-3xl font-bold text-foreground leading-tight mb-1">
              Smart Alarm
            </h1>
            <p
              className="font-display text-3xl font-bold leading-tight mb-3"
              style={{ color: "oklch(var(--accent-alarm))" }}
            >
              Pro
            </p>
            <p className="text-muted-foreground text-sm font-body">
              Wake up smarter, every day ⏰
            </p>
          </motion.div>

          {/* Loading dots */}
          <motion.div
            className="absolute bottom-16 flex gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full"
                style={{ background: "oklch(var(--accent-alarm))" }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              />
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
