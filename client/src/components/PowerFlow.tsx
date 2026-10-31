import { motion } from "framer-motion";
import { BatteryCharging, PlugZap, Sun } from "lucide-react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { salesAssets } from "@/lib/salesAssets";
import "./PowerFlow.css";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * "Follow the energy" diagram: sunlight is harvested, stored in the Nest 600 and
 * delivered to devices. The connectors animate a marching dash so the flow reads
 * left-to-right without any scroll input.
 */
export default function PowerFlow() {
  const reduced = usePrefersReducedMotion();

  const rise = (delay = 0) => ({
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.35 },
    transition: { duration: reduced ? 0 : 0.6, ease: EASE, delay },
  });

  return (
    <section
      className="power-flow sales-wrap"
      aria-labelledby="power-flow-title"
    >
      <motion.div {...rise()} className="sales-section-heading">
        <span className="sales-eyebrow">SUNLIGHT IN. POWER OUT.</span>
        <h2 id="power-flow-title">
          Follow
          <br />
          the energy.
        </h2>
        <p>
          Generation, storage and delivery working as one.
          <br />
          No cable, no connection, no compromise.
        </p>
      </motion.div>

      <div className="power-flow__diagram">
        <motion.article {...rise(0.05)} className="power-flow__node">
          <span className="power-flow__glyph" aria-hidden="true">
            <Sun size={22} strokeWidth={1.5} />
          </span>
          <span className="sales-mono">01 / HARVEST</span>
          <strong>
            600<small>W</small>
          </strong>
          <p>Deployable solar panels turn daylight into usable power.</p>
        </motion.article>

        <div className="power-flow__link" aria-hidden="true" />

        <motion.article
          {...rise(0.15)}
          className="power-flow__node power-flow__node--core"
        >
          <span className="power-flow__orbit" aria-hidden="true" />
          <img
            className="power-flow__product"
            src={salesAssets.productCutoutTight}
            alt="GEP Nest 600 portable solar energy unit"
            width="996"
            height="906"
            loading="lazy"
          />
          <span className="power-flow__core-tag sales-mono">
            02 / STORE + DELIVER
          </span>
          <strong>
            1,200<small>Wh</small>
          </strong>
          <p>Held in the Nest 600 and shared out wherever you need it.</p>
        </motion.article>

        <div className="power-flow__link" aria-hidden="true" />

        <motion.article {...rise(0.25)} className="power-flow__node">
          <span className="power-flow__glyph" aria-hidden="true">
            <PlugZap size={22} strokeWidth={1.5} />
          </span>
          <span className="sales-mono">03 / POWER UP</span>
          <strong>
            1,200<small>W</small>
          </strong>
          <p>
            USB-A, USB-C, wireless and AC output for your everyday essentials.
          </p>
        </motion.article>
      </div>

      <motion.div {...rise(0.3)} className="power-flow__note">
        <BatteryCharging size={18} strokeWidth={1.5} aria-hidden="true" />
        <span>
          Combined connected load must stay within the unit’s 1,200 W protected
          output.
        </span>
      </motion.div>
    </section>
  );
}
