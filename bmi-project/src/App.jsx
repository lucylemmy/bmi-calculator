import { useMemo, useState } from 'react'
import './App.css'
import logo from './assets/BMI tracking.png'

export default function App() {
  const [heightCm, setHeightCm] = useState('')
  const [weightKg, setWeightKg] = useState('')
  const [unitSystem, setUnitSystem] = useState('metric')
  const [systolic, setSystolic] = useState('')
  const [diastolic, setDiastolic] = useState('')
  const [heartRate, setHeartRate] = useState('')
  const [temperatureC, setTemperatureC] = useState('');
  const [respiratoryRate, setRespiratoryRate] = useState('');
  const [spo2, setSpo2] = useState('');

  const parsedHeightCm = Number.parseFloat(heightCm)
  const parsedWeightKg = Number.parseFloat(weightKg)
  const parsedSystolic = Number.parseInt(systolic, 10)
  const parsedDiastolic = Number.parseInt(diastolic, 10)
  const parsedHeartRate = Number.parseInt(heartRate, 10)
  const parsedTemperatureC = Number.parseFloat(temperatureC);
  const parsedRespiratoryRate = Number.parseInt(respiratoryRate, 10);
  const parsedSpo2 = Number.parseInt(spo2, 10);

  const bmi = useMemo(() => {
    if (!Number.isFinite(parsedHeightCm) || !Number.isFinite(parsedWeightKg)) return null
    const heightMeters = parsedHeightCm / 100
    if (heightMeters <= 0) return null
    const bmiValue = parsedWeightKg / (heightMeters * heightMeters)
    if (!Number.isFinite(bmiValue)) return null
    return Number.parseFloat(bmiValue.toFixed(1))
  }, [parsedHeightCm, parsedWeightKg])

  const classification = useMemo(() => {
    if (bmi == null) return null
    if (bmi < 18.5) return 'Underweight'
    if (bmi < 25) return 'Normal weight'
    if (bmi < 30) return 'Overweight'
    return 'Obesity'
  }, [bmi])

  const bloodPressureInsights = useMemo(() => {
    if (!Number.isFinite(parsedSystolic) || !Number.isFinite(parsedDiastolic)) return null
    if (parsedSystolic <= 0 || parsedDiastolic <= 0) return null
    if (parsedSystolic > 180 || parsedDiastolic > 120) {
      return {
        label: 'Hypertensive Crisis',
        tone: 'critical',
        description: 'Seek emergency care. Extremely high readings can lead to stroke or organ damage.',
      }
    }
    if (parsedSystolic >= 140 || parsedDiastolic >= 90) {
      return {
        label: 'Hypertension Stage 2',
        tone: 'alert',
        description: 'Work with your healthcare team on medication and lifestyle changes to bring readings down.',
      }
    }
    if (parsedSystolic >= 130 || parsedDiastolic >= 80) {
      return {
        label: 'Hypertension Stage 1',
        tone: 'caution',
        description: 'Adopt heart-healthy habits and monitor regularly to prevent further increases.',
      }
    }
    if (parsedSystolic >= 120 && parsedDiastolic < 80) {
      return {
        label: 'Elevated Blood Pressure',
        tone: 'caution',
        description: 'Keep an eye on your readings and prioritize sleep, stress management, and movement.',
      }
    }
    if (parsedSystolic < 90 || parsedDiastolic < 60) {
      return {
        label: 'Hypotension (Low)',
        tone: 'caution',
        description: 'Talk with a clinician if low readings cause dizziness, blurred vision, or fatigue.',
      }
    }
    return {
      label: 'Normal Range',
      tone: 'normal',
      description: 'Great job. Continue balancing nutrition, activity, hydration, and recovery.',
    }
  }, [parsedSystolic, parsedDiastolic])

  const heartRateInsight = useMemo(() => {
    if (!Number.isFinite(parsedHeartRate)) return null
    if (parsedHeartRate <= 0) return null
    if (parsedHeartRate < 60) {
      return {
        label: 'Bradycardia',
        tone: 'caution',
        description:
          'A lower-than-average resting heart rate. Well-trained athletes may fall here, but check with a clinician if you feel dizzy, faint, or unusually tired.',
      }
    }
    if (parsedHeartRate <= 100) {
      return {
        label: 'Normal Resting Range',
        tone: 'normal',
        description:
          'Typical adult resting heart rate. Consistent aerobic activity, stress management, and hydration help keep it steady.',
      }
    }
    return {
      label: 'Tachycardia',
      tone: 'alert',
      description:
        'A higher-than-average resting heart rate. Monitor trends, limit stimulants, and consult a clinician to rule out underlying causes.',
    }
  }, [parsedHeartRate])
  const temperatureInsight = useMemo(() => {
    if (!Number.isFinite(parsedTemperatureC)) return null;
    if (parsedTemperatureC <= 0) return null;

    // Convert to Fahrenheit for imperial display if needed, but calculate in C
    const tempF = (parsedTemperatureC * 9/5) + 32;

    if (parsedTemperatureC >= 38) {
      return {
        label: parsedTemperatureC >= 40 ? 'Hyperpyrexia (Severe Fever)' : 'Fever',
        tone: parsedTemperatureC >= 40 ? 'critical' : 'alert',
        description: parsedTemperatureC >= 40 
          ? 'Dangerously high-seek emergency care to prevent seizures or organ damage.' 
          : 'Elevated temperature. Rest, hydrate, and consult a doctor if it persists >48 hours or with symptoms.',
      };
    }
    if (parsedTemperatureC < 36) {
      return {
        label: 'Hypothermia',
        tone: 'critical',
        description: 'Low body temperature-warm up gradually and seek medical help if shivering or confused.',
      };
    }
    return {
      label: 'Normal Range',
      tone: 'normal',
      description: 'Healthy core temperature. Track trends with consistent measurement methods.',
    };
  }, [parsedTemperatureC]);

  const respiratoryRateInsight = useMemo(() => {
    if (!Number.isFinite(parsedRespiratoryRate)) return null;
    if (parsedRespiratoryRate <= 0) return null;

    if (parsedRespiratoryRate < 12) {
      return {
        label: 'Bradypnea (Low)',
        tone: 'caution',
        description: 'Slower breathing-may indicate relaxation or issues like opioid use; monitor for fatigue.',
      };
    }
    if (parsedRespiratoryRate <= 20) {
      return {
        label: 'Normal Range',
        tone: 'normal',
        description: 'Typical adult resting rate. Deep breathing exercises can help maintain this.',
      };
    }
    if (parsedRespiratoryRate <= 24) {
      return {
        label: 'Tachypnea (Elevated)',
        tone: 'alert',
        description: 'Faster breathing-could be from anxiety or mild illness; rest and recheck.',
      };
    }
    return {
      label: 'Severe Tachypnea',
      tone: 'critical',
      description: 'Very rapid breathing-seek immediate care if with chest pain or shortness of breath.',
    };
  }, [parsedRespiratoryRate]);

  const spo2Insight = useMemo(() => {
    if (!Number.isFinite(parsedSpo2)) return null;
    if (parsedSpo2 < 0 || parsedSpo2 > 100) return null;

    if (parsedSpo2 < 92) {
      return {
        label: 'Low Oxygen Saturation',
        tone: 'critical',
        description: 'Below normal-get fresh air and seek emergency help if dizzy or short of breath.',
      };
    }
    if (parsedSpo2 < 95) {
      return {
        label: 'Borderline Low',
        tone: 'alert',
        description: 'Slightly reduced-reposition sensor and retest; consult if persistent.',
      };
    }
    return {
      label: 'Normal Range',
      tone: 'normal',
      description: 'Good oxygenation. Ensure device is clean and fitted properly for accurate reads.',
    };
  }, [parsedSpo2]);

  const handleUnitChange = (event) => {
    const nextSystem = event.target.value
    setUnitSystem(nextSystem)
    setHeightCm('')
    setWeightKg('')
  }

  const convertValue = (rawValue, type) => {
    if (rawValue === '') return ''
    const numericValue = Number.parseFloat(rawValue)
    if (Number.isNaN(numericValue) || numericValue < 0) return ''
    if (type === 'height' && unitSystem === 'imperial') {
      return (numericValue * 2.54).toFixed(1)
    }
    if (type === 'weight' && unitSystem === 'imperial') {
      return (numericValue / 2.205).toFixed(1)
    }
    return rawValue
  }

  const handleNonNegativeChange = (setter) => (event) => {
    const { value } = event.target
    if (value === '') {
      setter('')
      return
    }
    const numericValue = Number.parseFloat(value)
    if (!Number.isNaN(numericValue) && numericValue >= 0) {
      setter(value)
    }
  }

  return (
    <div className="app">
      <header>
        <img src={logo} alt="BMI Tracking" className="logo" />
        <h1>BMI Calculator</h1>
        <p>Enter your measurements to calculate your body mass index.</p>
      </header>
      
      <main className="main-content">
        <div className="layout-grid">
          <section className="controls card fade-in" style={{ '--delay': '0s' }}>
            <fieldset>
              <legend>Unit System</legend>
              <label>
                <input
                  type="radio"
                  name="unit-system"
                  value="metric"
                  checked={unitSystem === 'metric'}
                  onChange={handleUnitChange}
                />
                Metric (cm, kg)
              </label>
              <label>
                <input
                  type="radio"
                  name="unit-system"
                  value="imperial"
                  checked={unitSystem === 'imperial'}
                  onChange={handleUnitChange}
                />
                Imperial (in, lbs)
              </label>
            </fieldset>

            <label className="input-group">
              <span>Height</span>
              <input
                type="number"
                step="0.1"
                min="0"
                value={unitSystem === 'metric' ? heightCm : heightCm !== '' ? (parsedHeightCm / 2.54).toFixed(1) : ''}
                onChange={(event) => {
                  const converted = convertValue(event.target.value, 'height')
                  if (converted === '') {
                    setHeightCm('')
                    return
                  }
                  const numericValue = Number.parseFloat(converted)
                  if (!Number.isNaN(numericValue) && numericValue >= 0) {
                    setHeightCm(converted)
                  }
                }}
                placeholder={unitSystem === 'metric' ? 'centimeters' : 'inches'}
              />
            </label>

            <label className="input-group">
              <span>Weight</span>
              <input
                type="number"
                step="0.1"
                min="0"
                value={unitSystem === 'metric' ? weightKg : weightKg !== '' ? (parsedWeightKg * 2.205).toFixed(1) : ''}
                onChange={(event) => {
                  const converted = convertValue(event.target.value, 'weight')
                  if (converted === '') {
                    setWeightKg('')
                    return
                  }
                  const numericValue = Number.parseFloat(converted)
                  if (!Number.isNaN(numericValue) && numericValue >= 0) {
                    setWeightKg(converted)
                  }
                }}
                placeholder={unitSystem === 'metric' ? 'kilograms' : 'pounds'}
              />
            </label>
          </section>

          <section className="results card fade-in" style={{ '--delay': '0.1s' }}>
            <h2>Your BMI</h2>
            {bmi == null ? (
              <p className="placeholder">Enter your height and weight above.</p>
            ) : (
              <div className="result-card">
                <p className="bmi-value">{bmi}</p>
                {classification && <p className="classification">{classification}</p>}
              </div>
            )}
          </section>

          <section className="explanation card fade-in" style={{ '--delay': '0.2s' }}>
            <h3>How is BMI Calculated?</h3>
            <p>
              BMI compares your weight to your height using the formula <strong>weight (kg) / height (m)²</strong>. The
              calculator converts imperial measurements to metric behind the scenes before performing the calculation.
            </p>
            <p>
              Because BMI uses total body weight, it cannot distinguish between fat, muscle, or bone density. Consider it a
              quick screening tool rather than a medical diagnosis.
            </p>
            <h4>What Your Number Means</h4>
            <ul>
              <li>
                <strong>Underweight</strong>: below 18.5 - talk with a clinician if you have unintentional weight loss or
                nutrition concerns.
              </li>
              <li>
                <strong>Normal weight</strong>: 18.5 to 24.9 - maintain balanced nutrition, sleep, movement, and stress
                management.
              </li>
              <li>
                <strong>Overweight</strong>: 25.0 to 29.9 - focus on sustainable lifestyle habits; BMI alone does not define
                health.
              </li>
              <li>
                <strong>Obesity</strong>: 30.0 or higher - discuss personalized guidance with a healthcare professional,
                especially if you have other risk factors.
              </li>
            </ul>
            <p className="disclaimer">
              Always consult a doctor or registered dietitian for an individual assessment. Factors such as age, ethnicity,
              pregnancy, and muscle mass can make BMI less accurate.
            </p>
          </section>
        </div>

        <section className="vital-tools fade-in" style={{ '--delay': '0.3s' }}>
          <h3>Track Other Vital Signs</h3>
          <div className="vital-grid">
            <div className="vital-card fade-in" style={{ '--delay': '0.35s' }}>
              <div className="card-intro">
                <h4>Blood Pressure Guide</h4>
                <p>
                  Enter your systolic (top number) and diastolic (bottom number) readings to see how they align with
                  current clinical guidelines.
                </p>
              </div>
              <div className="dual-input">
                <label>
                  <span>Systolic (mmHg)</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={systolic}
                    onChange={handleNonNegativeChange(setSystolic)}
                    placeholder="e.g. 118"
                  />
                </label>
                <label>
                  <span>Diastolic (mmHg)</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={diastolic}
                    onChange={handleNonNegativeChange(setDiastolic)}
                    placeholder="e.g. 76"
                  />
                </label>
              </div>
              {bloodPressureInsights ? (
                <div className={`status status--${bloodPressureInsights.tone}`}>
                  <span className="status-label">{bloodPressureInsights.label}</span>
                  <p>{bloodPressureInsights.description}</p>
                </div>
              ) : (
                <p className="placeholder secondary">Enter systolic and diastolic values to interpret your reading.</p>
              )}
              <ul className="range-list">
                <li>
                  <strong>Normal:</strong> &lt;120 / &lt;80 mmHg
                </li>
                <li>
                  <strong>Elevated:</strong> 120-129 / &lt;80 mmHg
                </li>
                <li>
                  <strong>Stage 1:</strong> 130-139 or 80-89 mmHg
                </li>
                <li>
                  <strong>Stage 2:</strong> 140-180 or 90-120 mmHg
                </li>
                <li>
                  <strong>Crisis:</strong> &gt;180 or &gt;120 mmHg - seek emergency care
                </li>
              </ul>
            </div>

            <div className="vital-card fade-in" style={{ '--delay': '0.4s' }}>
              <div className="card-intro">
                <h4>Heart Rate Insight</h4>
                <p>Measure your resting pulse (beats per minute) after sitting calmly for at least five minutes.</p>
              </div>
              <div className="single-input">
                <label>
                  <span>Resting BPM</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={heartRate}
                    onChange={handleNonNegativeChange(setHeartRate)}
                    placeholder="e.g. 72"
                  />
                </label>
              </div>
              {heartRateInsight ? (
                <div className={`status status--${heartRateInsight.tone}`}>
                  <span className="status-label">{heartRateInsight.label}</span>
                  <p>{heartRateInsight.description}</p>
                </div>
              ) : (
                <p className="placeholder secondary">Log a resting heart rate to receive personalised context.</p>
              )}
              <ul className="range-list">
                <li>
                  <strong>Endurance athletes:</strong> 40-60 bpm
                </li>
                <li>
                  <strong>Adults at rest:</strong> 60-100 bpm
                </li>
                <li>
                  <strong>Pregnancy:</strong> May trend 10-15 bpm higher
                </li>
                <li>
                  <strong>Flag for review:</strong> &lt;50 bpm with symptoms or &gt;120 bpm at rest
                </li>
              </ul>
            </div>
            <div className="vital-card fade-in" style={{ '--delay': '0.45s' }}>
              <div className="card-intro">
                <h4>Body Temperature Guide</h4>
                <p>Measure orally, rectally, or via ear/forehead for accuracy. Note the time of day, as temperature fluctuates.</p>
              </div>
              <div className="single-input">
                <label>
                  <span>Temperature (°C)</span>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    inputMode="numeric"
                    value={temperatureC}
                    onChange={handleNonNegativeChange(setTemperatureC)}
                    placeholder="e.g. 36.8"
                  />
                </label>
              </div>
              {temperatureInsight ? (
                <div className={`status status--${temperatureInsight.tone}`}>
                  <span className="status-label">{temperatureInsight.label}</span>
                  <p>{temperatureInsight.description}</p>
                </div>
              ) : (
                <p className="placeholder secondary">Enter your temperature to get insights.</p>
              )}
              <ul className="range-list">
                <li><strong>Normal:</strong> 36.1-37.2 °C (97-99 °F)</li>
                <li><strong>Fever:</strong> ≥38 °C (100.4 °F)</li>
                <li><strong>Hypothermia:</strong> &lt;35 °C (95 °F)</li>
                <li><strong>Children:</strong> Slightly higher; consult pediatric guidelines</li>
              </ul>
            </div>

            <div className="vital-card fade-in" style={{ '--delay': '0.5s' }}>
              <div className="card-intro">
                <h4>Respiratory Rate Guide</h4>
                <p>Count breaths for 60 seconds at rest. One breath = full inhale + exhale.</p>
              </div>
              <div className="single-input">
                <label>
                  <span>Breaths per Minute</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    inputMode="numeric"
                    value={respiratoryRate}
                    onChange={handleNonNegativeChange(setRespiratoryRate)}
                    placeholder="e.g. 16"
                  />
                </label>
              </div>
              {respiratoryRateInsight ? (
                <div className={`status status--${respiratoryRateInsight.tone}`}>
                  <span className="status-label">{respiratoryRateInsight.label}</span>
                  <p>{respiratoryRateInsight.description}</p>
                </div>
              ) : (
                <p className="placeholder secondary">Enter your respiratory rate for feedback.</p>
              )}
              <ul className="range-list">
                <li><strong>Adults:</strong> 12-20 bpm</li>
                <li><strong>Children (6-12):</strong> 20-30 bpm</li>
                <li><strong>Infants:</strong> 30-60 bpm</li>
                <li><strong>Alert:</strong> &lt;12 or &gt;24 bpm at rest</li>
              </ul>
            </div>

            <div className="vital-card fade-in" style={{ '--delay': '0.55s' }}>
              <div className="card-intro">
                <h4>Oxygen Saturation Guide</h4>
                <p>Use a pulse oximeter on a warm finger, away from nail polish or motion.</p>
              </div>
              <div className="single-input">
                <label>
                  <span>SpO₂ (%)</span>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    step="1"
                    inputMode="numeric"
                    value={spo2}
                    onChange={handleNonNegativeChange(setSpo2)}
                    placeholder="e.g. 98"
                  />
                </label>
              </div>
              {spo2Insight ? (
                <div className={`status status--${spo2Insight.tone}`}>
                  <span className="status-label">{spo2Insight.label}</span>
                  <p>{spo2Insight.description}</p>
                </div>
              ) : (
                <p className="placeholder secondary">Enter your SpO₂ reading to interpret it.</p>
              )}
              <ul className="range-list">
                <li><strong>Healthy:</strong> 95-100%</li>
                <li><strong>Acceptable (lung conditions):</strong> 88-92%</li>
                <li><strong>Low:</strong> &lt;92%-seek help if symptomatic</li>
                <li><strong>Tip:</strong> Retest if cold hands affect reading</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="knowledge-base card fade-in" style={{ '--delay': '0.6s' }}>
          <h3>Vital Sign Reference Library</h3>
          <div className="article-grid">
            <article className="article-card fade-in" style={{ '--delay': '0.5s' }}>
              <h4>Body Temperature</h4>
              <p>
                Core body temperature reflects how effectively your metabolism balances heat production and heat loss. A
                healthy adult usually ranges between 36.1&nbsp;°C and 37.2&nbsp;°C (97-99&nbsp;°F), with the lowest point
                occurring in the early morning and the highest in the late afternoon.
              </p>
              <p>
                Temperature can rise with infection, intense exercise, dehydration, or hormonal shifts and may drop with
                exposure to cold environments, certain medications, or endocrine disorders. Use the same measurement site
                (oral, tympanic, temporal, or rectal) to track trends accurately.
              </p>
              <ul>
                <li>
                  <strong>Fever:</strong> ≥38&nbsp;°C (100.4&nbsp;°F) - monitor hydration and seek clinical advice if it
                  persists.
                </li>
                <li>
                  <strong>Hypothermia:</strong> &lt;35&nbsp;°C (95&nbsp;°F) - requires urgent warming and medical
                  evaluation.
                </li>
                <li>
                  <strong>Children:</strong> Temperature swings faster; contact a pediatrician with any concerns.
                </li>
              </ul>
              <p className="note">
                Modern wearables estimate skin temperature trends, but confirmed fevers should always be measured with a
                clinical-grade thermometer.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.55s' }}>
              <h4>Respiratory Rate</h4>
              <p>
                Respiratory rate counts how many full breaths you take in one minute. It is a sensitive marker of how your
                lungs and cardiovascular system respond to activity, altitude, stress, or illness.
              </p>
              <p>
                Count each rise of the chest for 60 seconds while at rest to capture a baseline. Rates naturally increase
                during exercise, pregnancy, fever, or anxiety, and decrease during deep sleep or meditation practices that
                emphasize slow breathing.
              </p>
              <ul>
                <li>
                  <strong>Adults:</strong> 12-20 breaths per minute at rest.
                </li>
                <li>
                  <strong>Children:</strong> 20-30 breaths (ages 6-12) and 30-60 breaths for infants.
                </li>
                <li>
                  <strong>Seek care:</strong> &lt;10 or &gt;24 breaths per minute at rest can signal respiratory distress.
                </li>
              </ul>
              <p className="note">
                Persistent shortness of breath, chest pain, bluish lips, or labored breathing warrant immediate medical
                evaluation.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.6s' }}>
              <h4>Oxygen Saturation (SpO₂)</h4>
              <p>
                Oxygen saturation expresses how much oxygen your red blood cells carry compared with their full capacity.
                Fingertip pulse oximeters and many smartwatches shine light through the skin to estimate this percentage.
              </p>
              <p>
                Readings can dip temporarily at high altitude, during apnea events, or if circulation to the fingertip is
                reduced by cold or tight straps. Nail polish, movement, and poor sensor contact may also distort results.
              </p>
              <ul>
                <li>
                  <strong>Healthy adults:</strong> 95-100% at sea level.
                </li>
                <li>
                  <strong>Chronic lung conditions:</strong> Follow the target range recommended by your clinician (often
                  88-92%).
                </li>
                <li>
                  <strong>Red flag:</strong> &lt;92% with symptoms such as confusion or breathlessness - call emergency
                  services.
                </li>
              </ul>
              <p className="note">
                SpO₂ is a screening metric; arterial blood gas analysis remains the diagnostic gold standard in hospitals.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.65s' }}>
              <h4>Blood Glucose Levels</h4>
              <p>
                Blood glucose (blood sugar) levels indicate how well your body regulates energy from food. Consistent monitoring 
                helps prevent diabetes complications and guides treatment decisions for those already diagnosed.
              </p>
              <p>
                Levels fluctuate throughout the day based on meals, activity, stress, medications, and sleep quality. Fasting 
                tests (8+ hours without food) provide the most reliable baseline, while random tests help track daily patterns.
              </p>
              <ul>
                <li>
                  <strong>Normal fasting:</strong> 70-99 mg/dL (3.9-5.5 mmol/L)
                </li>
                <li>
                  <strong>Prediabetes:</strong> 100-125 mg/dL - lifestyle changes can reverse this
                </li>
                <li>
                  <strong>Diabetes:</strong> ≥126 mg/dL fasting or ≥200 mg/dL random with symptoms
                </li>
                <li>
                  <strong>Hypoglycemia:</strong> &lt;70 mg/dL - consume 15g fast-acting carbs and retest in 15 min
                </li>
              </ul>
              <p className="note">
                HbA1c tests show average glucose over 2-3 months; values ≥6.5% indicate diabetes. Work with your healthcare 
                team for personalized targets.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.7s' }}>
              <h4>Hydration & Fluid Balance</h4>
              <p>
                Proper hydration supports every bodily function-regulating temperature, transporting nutrients, cushioning 
                joints, and flushing waste. Even mild dehydration (1-2% body weight loss) can impair concentration and performance.
              </p>
              <p>
                Daily fluid needs vary by body size, activity level, climate, and health status. Urine color is a simple 
                indicator: pale yellow suggests good hydration, while dark amber signals you need more fluids.
              </p>
              <ul>
                <li>
                  <strong>General guideline:</strong> 8-10 cups (2-2.5 liters) daily for adults
                </li>
                <li>
                  <strong>During exercise:</strong> Add 1-2 cups per hour of activity
                </li>
                <li>
                  <strong>Hot weather:</strong> Increase by 2-4 cups to compensate for sweat loss
                </li>
                <li>
                  <strong>Signs of dehydration:</strong> Thirst, dry mouth, fatigue, dizziness, dark urine
                </li>
                <li>
                  <strong>Severe dehydration:</strong> Confusion, rapid heartbeat, no urination - seek emergency care
                </li>
              </ul>
              <p className="note">
                Water, herbal teas, and water-rich foods (fruits, vegetables) all contribute to hydration. Limit caffeine and 
                alcohol as they have mild diuretic effects.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.75s' }}>
              <h4>Sleep Quality & Duration</h4>
              <p>
                Sleep is essential for physical recovery, memory consolidation, immune function, and emotional regulation. 
                Chronic sleep deprivation increases risks of obesity, heart disease, diabetes, and mental health disorders.
              </p>
              <p>
                Quality matters as much as quantity-deep and REM sleep stages are crucial for restoration. Factors like 
                consistent bedtime routines, dark/cool environments, and limiting screens before bed improve sleep architecture.
              </p>
              <ul>
                <li>
                  <strong>Adults:</strong> 7-9 hours per night
                </li>
                <li>
                  <strong>Teenagers:</strong> 8-10 hours per night
                </li>
                <li>
                  <strong>School-age children:</strong> 9-11 hours per night
                </li>
                <li>
                  <strong>Sleep debt:</strong> Can't be fully "caught up" on weekends; aim for consistency
                </li>
                <li>
                  <strong>Warning signs:</strong> Daytime sleepiness, difficulty concentrating, mood changes, frequent illness
                </li>
              </ul>
              <p className="note">
                If you snore loudly, gasp during sleep, or feel unrested despite adequate hours, discuss sleep apnea screening 
                with your doctor. Untreated apnea strains the heart and disrupts restorative sleep.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.8s' }}>
              <h4>Physical Activity Guidelines</h4>
              <p>
                Regular exercise strengthens your heart, builds muscle and bone density, improves mood, and reduces chronic 
                disease risk. Movement doesn't require gym memberships-walking, gardening, dancing, and active play all count.
              </p>
              <p>
                The key is finding activities you enjoy and can sustain long-term. Start slowly if you're new to exercise, 
                and gradually increase intensity and duration to avoid injury and build lasting habits.
              </p>
              <ul>
                <li>
                  <strong>Adults:</strong> 150 minutes moderate aerobic activity or 75 minutes vigorous per week
                </li>
                <li>
                  <strong>Strength training:</strong> 2+ days per week targeting all major muscle groups
                </li>
                <li>
                  <strong>Children/teens:</strong> 60 minutes of moderate-to-vigorous activity daily
                </li>
                <li>
                  <strong>Older adults:</strong> Include balance exercises to prevent falls
                </li>
                <li>
                  <strong>Break it up:</strong> Three 10-minute sessions provide similar benefits to one 30-minute session
                </li>
              </ul>
              <p className="note">
                Any movement is better than none. If you have chronic conditions or haven't exercised recently, consult your 
                healthcare provider before starting a new fitness program.
              </p>
            </article>

            <article className="article-card fade-in" style={{ '--delay': '0.85s' }}>
              <h4>Mental Health & Stress Management</h4>
              <p>
                Mental and physical health are deeply interconnected. Chronic stress elevates cortisol, weakening immunity, 
                raising blood pressure, and disrupting sleep and digestion. Prioritizing mental wellness is preventive medicine.
              </p>
              <p>
                Effective stress management includes identifying triggers, building healthy coping strategies, maintaining 
                social connections, and seeking professional support when needed. Small daily practices compound over time.
              </p>
              <ul>
                <li>
                  <strong>Daily techniques:</strong> Deep breathing, mindfulness meditation, journaling, nature walks
                </li>
                <li>
                  <strong>Social support:</strong> Regular connection with friends, family, or support groups
                </li>
                <li>
                  <strong>Professional help:</strong> Therapy, counseling, or psychiatric care for persistent symptoms
                </li>
                <li>
                  <strong>Warning signs:</strong> Persistent sadness, anxiety, irritability, withdrawal, changes in sleep/appetite
                </li>
                <li>
                  <strong>Crisis resources:</strong> National Suicide Prevention Lifeline: 988 (US), emergency services: 911
                </li>
              </ul>
              <p className="note">
                Mental health conditions like depression and anxiety are treatable medical issues, not character flaws. 
                Early intervention leads to better outcomes-don't hesitate to reach out.
              </p>
            </article>
          </div>
        </section>
      </main>
    </div>
  )
}
