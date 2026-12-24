import { useState } from 'react'
import { BrainCircuit, Info } from 'lucide-react'
import { shapScenarios } from '../data.js'
import { useReveal } from '../hooks/useReveal.js'
import './ShapDemo.css'

export default function ShapDemo() {
  const ref = useReveal()
  const [scenarioId, setScenarioId] = useState(shapScenarios[0].id)

  const scenario = shapScenarios.find((s) => s.id === scenarioId) || shapScenarios[0]
  const totalDelta = scenario.features.reduce((sum, f) => sum + f.impact, 0)
  const predicted = scenario.baseline + totalDelta
  const maxAbs = Math.max(...scenario.features.map((f) => Math.abs(f.impact)), 0.5)

  return (
    <section id="ml-demo" className="section shap">
      <div className="container reveal" ref={ref}>
        <div className="section-header">
          <div>
            <p className="eyebrow">interactive lab</p>
            <h2 className="section-title">Explainable ML — SHAP Explorer</h2>
            <p className="section-desc">
              Inspired by my Climate Impact Prediction pipeline: switch scenarios to see how additive feature contributions shift a baseline forecast.
            </p>
          </div>

          <div className="shap__tabs" role="tablist" aria-label="Choose climate scenario">
            {shapScenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={scenarioId === item.id}
                className={`proj-filter ${scenarioId === item.id ? 'is-active' : ''}`}
                onClick={() => setScenarioId(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="card-surface shap__panel">
          <div className="shap__summary">
            <div className="shap__summary-item">
              <span className="shap__label">Baseline E[f(x)]</span>
              <strong className="shap__num">+{scenario.baseline.toFixed(2)}°C</strong>
            </div>
            <div className="shap__summary-item">
              <span className="shap__label">Net SHAP Shift</span>
              <strong className={`shap__num ${totalDelta >= 0 ? 'is-pos' : 'is-neg'}`}>
                {totalDelta >= 0 ? '+' : ''}
                {totalDelta.toFixed(2)}°C
              </strong>
            </div>
            <div className="shap__summary-item">
              <span className="shap__label">Predicted Anomaly</span>
              <strong className="shap__num shap__num--final">
                <BrainCircuit size={18} aria-hidden="true" />
                +{predicted.toFixed(2)}°C
              </strong>
            </div>
          </div>

          <div className="shap__bars" role="list" aria-label="SHAP feature contributions">
            {scenario.features.map((feat) => {
              const widthPct = (Math.abs(feat.impact) / maxAbs) * 100
              const positive = feat.impact >= 0
              return (
                <div className="shap__row" role="listitem" key={feat.name}>
                  <div className="shap__feat">
                    <span className="shap__feat-name">{feat.name}</span>
                    <span className="shap__feat-val">{feat.value}</span>
                  </div>

                  <div className="shap__track" aria-hidden="true">
                    <span className="shap__zero" />
                    <div
                      className={`shap__bar ${positive ? 'is-pos' : 'is-neg'}`}
                      style={{
                        width: `${widthPct / 2}%`,
                        left: positive ? '50%' : `${50 - widthPct / 2}%`,
                      }}
                    />
                  </div>

                  <span className={`shap__impact ${positive ? 'is-pos' : 'is-neg'}`}>
                    {positive ? '+' : ''}
                    {feat.impact.toFixed(2)}
                  </span>
                </div>
              )
            })}
          </div>

          <p className="shap__note">
            <Info size={14} aria-hidden="true" />
            <span>
              Illustrative client-side demo visualizing additive SHAP logic (`f(x) = E[f(x)] + Σ φᵢ`) — zero backend latency.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}
