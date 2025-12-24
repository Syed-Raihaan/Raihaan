import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ghost, Utensils, PartyPopper, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const variants = {
  initial: { opacity: 0, scale: 0.8, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.5, y: -20 }
};

export default function App() {
  const [step, setStep] = useState(0);
  const [noCount, setNoCount] = useState(0);

  const handleNoClick = () => {
    setNoCount(prev => prev + 1);
  };

  const handleYesClick = () => {
    setStep(3);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00b4d8', '#90e0ef', '#03045e']
    });
  };

  const getNoButtonText = () => {
    const texts = ["No", "Error 404", "Bro...", "Don't Click", "Seriously?", "Last Warning"];
    return texts[Math.min(noCount, texts.length - 1)];
  };

  return (
    <div className="app-container">
      <AnimatePresence mode='wait'>
        {step === 0 && (
          <motion.div
            key="start"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="glass-card"
          >
            <h1 style={{ marginBottom: '20px', color: '#00b4d8' }}>To My Bestie</h1>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="primary-btn"
              onClick={() => setStep(1)}
            >
              Start
            </motion.button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="sorry"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="glass-card"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              style={{ display: 'flex', justifyContent: 'center', marginBottom: '20px' }}
            >
              <Ghost size={80} color="#00b4d8" />
            </motion.div>
            <h2>I'm sorry for annoying you randomly.</h2>
            <h3 style={{ marginTop: '15px', color: '#555', fontStyle: 'italic', opacity: 0.8 }}>
              (It will happen again)
            </h3>
            <p style={{ marginTop: '20px', opacity: 0.9 }}>
              Can't stop, won't stop.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="secondary-btn"
              onClick={() => setStep(2)}
              style={{ marginTop: '30px' }}
            >
              Whatever, move on
            </motion.button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="lunch"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="glass-card"
          >
            <Utensils size={60} color="#00b4d8" style={{ marginBottom: '15px' }} />
            <h2>Lunch?</h2>
            <p>I'm hungry and you probably are too.</p>

            <div style={{ marginTop: '30px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="yes-btn"
                onClick={handleYesClick}
              >
                Yes
              </motion.button>

              <motion.button
                whileHover={noCount > 5 ? {} : { x: [0, -5, 5, -5, 5, 0] }}
                className="no-btn"
                onClick={handleNoClick}
                disabled={noCount > 5}
                style={{
                  opacity: noCount > 5 ? 0.5 : 1,
                  cursor: noCount > 5 ? 'not-allowed' : 'pointer'
                }}
              >
                {getNoButtonText()}
              </motion.button>
            </div>

            {noCount > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={noCount}
                style={{ color: '#e71d36', marginTop: '15px', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <AlertCircle size={18} />
                <span>{noCount > 5 ? "Button Disabled. Resistance is futile." : "User is only allowed to press Yes."}</span>
              </motion.div>
            )}
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="success"
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="glass-card"
          >
            <PartyPopper size={80} color="#00b4d8" style={{ marginBottom: '20px' }} />
            <h1 style={{ color: '#00b4d8' }}>Cool.</h1>
            <p style={{ marginTop: '10px', fontSize: '1.2rem' }}>See you there.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
